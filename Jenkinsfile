def parseTestTags(String expression) {
    def value = expression?.trim() ?: ''
    if (!value) {
        return ''
    }

    if (value.startsWith('(') && value.endsWith(')')) {
        value = value.substring(1, value.length() - 1).trim()
    }

    if (value.contains(',')) {
        def tags = value.split(',').collect { it.trim() }
        if (tags.any { !(it ==~ /@[A-Za-z0-9_-]+/) }) {
            throw new IllegalArgumentException('Use comma-separated tags such as (@tag1, @tag2).')
        }
        return tags.collect { "(?=.*${it})" }.join()
    }

    if (value ==~ /[A-Za-z0-9_@().?=+*|:-]+/) {
        return value
    }

    throw new IllegalArgumentException('TEST_TAGS contains unsupported characters.')
}

pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
    }

    parameters {
        string(
            name: 'TEST_TAGS',
            defaultValue: '',
            description: 'Optional tags: @tag, OR regex (@tag1|@tag2), or AND list (@tag1, @tag2). Empty runs all tests.'
        )
    }

    environment {
        CI = 'true'
    }

    stages {
        stage('Install dependencies') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm ci'
                    } else {
                        bat 'npm ci'
                    }
                }
            }
        }

        stage('Install Playwright browsers') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npx playwright install --with-deps webkit chromium'
                    } else {
                        bat 'npx playwright install webkit chromium'
                    }
                }
            }
        }

        stage('Run tests') {
            steps {
                script {
                    def tagPattern = parseTestTags(params.TEST_TAGS)
                    def testCommand = 'npx playwright test'

                    if (tagPattern) {
                        if (isUnix()) {
                            testCommand += " --grep '${tagPattern}'"
                        } else {
                            testCommand += " --grep \"${tagPattern}\""
                        }
                    }

                    if (isUnix()) {
                        sh testCommand
                    } else {
                        bat testCommand
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
        }
    }
}
