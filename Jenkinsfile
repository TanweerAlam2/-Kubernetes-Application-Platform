cd /c/Khan/kubernetes-app-platform

cat > Jenkinsfile <<'EOF'
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    parameters {
        booleanParam(
            name: 'DEPLOY_TO_K8S',
            defaultValue: false,
            description: 'Deploy the application to Kubernetes using Helm'
        )
    }

    environment {
        DOCKERHUB_CREDENTIALS = 'dockerhub-creds'
        K8S_NAMESPACE = 'employee-platform'
        HELM_RELEASE = 'employee-platform'
        HELM_CHART = './helm/app-platform'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm

                script {
                    env.IMAGE_TAG = "${env.BUILD_NUMBER}-${env.GIT_COMMIT.take(7)}"
                }

                sh '''
                    echo "Branch: $BRANCH_NAME"
                    echo "Commit: $GIT_COMMIT"
                    echo "Image tag: $IMAGE_TAG"
                '''
            }
        }

        stage('Backend Test') {
            steps {
                dir('backend') {
                    sh '''
                        if [ -f package-lock.json ]; then
                            npm ci
                        else
                            npm install
                        fi

                        npm test
                    '''
                }
            }
        }

        stage('Frontend Build and Test') {
            steps {
                dir('frontend') {
                    sh '''
                        npm ci
                        npm run test --if-present
                        npm run build
                    '''
                }
            }
        }

        stage('Docker Build') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: "${DOCKERHUB_CREDENTIALS}",
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    script {
                        env.FRONTEND_IMAGE =
                            "${DOCKERHUB_USER}/employee-platform-frontend:${env.IMAGE_TAG}"

                        env.BACKEND_IMAGE =
                            "${DOCKERHUB_USER}/employee-platform-backend:${env.IMAGE_TAG}"
                    }

                    sh '''
                        docker build -t "$FRONTEND_IMAGE" ./frontend
                        docker build -t "$BACKEND_IMAGE" ./backend
                    '''
                }
            }
        }

        stage('Trivy Security Scan') {
            steps {
                sh '''
                    trivy image \
                      --exit-code 1 \
                      --severity HIGH,CRITICAL \
                      --ignore-unfixed \
                      "$FRONTEND_IMAGE"

                    trivy image \
                      --exit-code 1 \
                      --severity HIGH,CRITICAL \
                      --ignore-unfixed \
                      "$BACKEND_IMAGE"
                '''
            }
        }

        stage('Push Images to Docker Hub') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: "${DOCKERHUB_CREDENTIALS}",
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        echo "$DOCKERHUB_TOKEN" | docker login \
                          --username "$DOCKERHUB_USER" \
                          --password-stdin

                        docker push "$FRONTEND_IMAGE"
                        docker push "$BACKEND_IMAGE"

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            when {
                expression {
                    return params.DEPLOY_TO_K8S
                }
            }

            steps {
                withCredentials([
                    file(
                        credentialsId: 'kubeconfig',
                        variable: 'KUBECONFIG'
                    ),
                    string(
                        credentialsId: 'db-password',
                        variable: 'DB_PASSWORD'
                    ),
                    string(
                        credentialsId: 'jwt-secret',
                        variable: 'JWT_SECRET'
                    )
                ]) {
                    sh '''
                        set +x

                        helm upgrade --install "$HELM_RELEASE" "$HELM_CHART" \
                          --namespace "$K8S_NAMESPACE" \
                          --create-namespace \
                          --set-string frontend.image.repository="${FRONTEND_IMAGE%:*}" \
                          --set-string frontend.image.tag="${IMAGE_TAG}" \
                          --set-string backend.image.repository="${BACKEND_IMAGE%:*}" \
                          --set-string backend.image.tag="${IMAGE_TAG}" \
                          --set-string postgres.auth.password="$DB_PASSWORD" \
                          --set-string jwtSecret="$JWT_SECRET" \
                          --wait \
                          --timeout 5m

                        kubectl rollout status deployment \
                          -n "$K8S_NAMESPACE" \
                          --timeout=180s
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully.'
        }

        failure {
            echo 'Pipeline failed. Check the stage logs.'
        }

        always {
            echo "Build number: ${env.BUILD_NUMBER}"
            echo "Image tag: ${env.IMAGE_TAG}"
        }
    }
}
EOF