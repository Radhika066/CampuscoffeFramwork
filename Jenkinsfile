// pipeline
// {
//      Agent any
    
// Parameters
// {
// choice:(name:'ENV'
// choices : ['SIT','Uat','Prod']
// description:'Target Environment'

// )
// string (name: 'TEST_TAG')
// defaultvalue : ''
// description :'Playwright test tag filter(leave blank to runALL test cases)'

//     }
// }
// stage('checkout code')
// {
//     steps {
//         echo "==========="
//         echo"Pulling code from Github..........."
//         echo"============"
//         checkout scm
//     }
// }
// //====Install dependancies=====
//  stage ('Install Dependancies')
//   steps
//   {
//     bat '''
//     @echo offf
//     echo ===========
//     echo checking Enviroment Runtimes
//     echo=========
//     node -v
//     call nmp -v

//     echo ===========
//     echo checking package Module Type
//     echo============

//     node -p "require('./package.json').type"
    
//     echo ===========
//     echo Installing NPM Dependendices
//     echo============

//     call npm ci

//     echo ===========
//     echo Installing Playwright Browser(chromium)
//     echo============

//     call npx playwright install chromium

//     ...
//     }
//   }

//   //==Complie TypeScript

//   stage('compile TypeScript')
//   {
//   steps
//   {
//   bat ...

//   call npx --no install tsc --noEmit
//      ...

//   }}

//   //========Run Playwright Test

//   stage('Run Playwright Tests')
//   {
//   steps
//   {
//   /*
//   *playwright failure must make jenkins build Failure
//   */
//   catchError
//   (
//   buildResult:'FAILURE',
//   stageResult:'FAILURE')
//   )
//   {
//   withEnv(["ENV= ${params.ENV}"])
//   {script{
//   def filterOption=""
//   if (params.Test_TAG?.trim()){
//   filteroptions= "--grep\"${params.TEST_TAG.trim()}\""
//   echo "renning tests matching tag '$
//   }}
//   }
  
//   }
  
  
//   }
//   }

pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                 url: 'https://github.com/Radhika066/CampuscoffeFramwork.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }
}

pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Radhika066/CampusCoffee.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }
}
post {
    success {
        emailext(
            subject: "SUCCESS: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
            body: "Your Jenkins build was successful.\nBuild URL: ${env.BUILD_URL}",
            to: "radhikagjadhav93@gmail.com"
        )
    }

    failure {
        emailext(
            subject: "FAILURE: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
            body: "Your Jenkins build failed.\nBuild URL: ${env.BUILD_URL}",
            to: "radhikagjadhav93@gmail.com"
        )
    }
}