const { awscdk } = require('projen');
const { Stability } = require('projen/lib/cdk');
const { NodePackageManager, UpgradeDependenciesSchedule } = require('projen/lib/javascript');

const project = new awscdk.AwsCdkConstructLibrary({
  author: 'Stefan Freitag',
  authorAddress: 'stefan.freitag@udo.edu',
  authorOrganization: false,
  cdkVersion: '2.280.1',
  constructsVersion: '10.8.1',
  defaultReleaseBranch: 'main',
  name: 'terraform-backend-s3-bucket',
  packageManager: NodePackageManager.YARN_CLASSIC,
  description: 'Creates an S3 bucket and a DynamoDB table for Terraform state and lock management.',
  repositoryUrl:
    'https://github.com/stefanfreitag/terraform-backend-s3-bucket.git',
  codeCov: true,
  jsiiVersion: '~7.1.0',
  jestOptions: {
    jestVersion: '^29',
  },
  devDeps: [
    '@aws-cdk/integ-tests-alpha@2.280.1-alpha.0',
    '@aws-cdk/integ-runner@2.210.3',
    'cdk-nag@2.38.2',
    'ts-node',
  ],
  depsUpgradeOptions: {
    workflowOptions: {
      schedule: UpgradeDependenciesSchedule.MONTHLY,
    },
  },
  keywords: ['aws', 'backend', 's3', 'terraform'],
  majorVersion: 1,
  stability: Stability.STABLE,
  publishToMaven: {
    javaPackage: 'io.github.stefanfreitag.cdk.terraformstatebackend',
    mavenArtifactId: 'terraformStateBackend',
    mavenGroupId: 'io.github.stefanfreitag',
  },
  publishToNuget: {
    dotNetNamespace: 'Io.Github.StefanFreitag',
    packageId: 'Io.Github.StefanFreitag.TerraformStateBackend',
  },
  publishToPypi: {
    module: 'terraform_backend_s3_bucket',
    distName: 'terraform-backend-s3-bucket',
  },
  typescriptVersion: '~6.0.0',
});

const common_exclude = ['.history/', '.dccache'];
project.npmignore.exclude(...common_exclude);
project.gitignore.exclude(...common_exclude);

project.synth();
