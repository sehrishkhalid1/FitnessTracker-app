import { Options } from 'swagger-jsdoc';
import YAML from 'yamljs';

const swaggerDocument = YAML.load('./swagger.yaml');

const swaggerOptions: Options = {
  definition: swaggerDocument,
  apis: ['./routes/*.ts'],
};

export default swaggerOptions;
