export default () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  database: {
    uri: process.env.MONGODB_URI || 'mongodb://admin:password@mongodb:27017',
    name: process.env.MONGODB_DATABASE || 'ellty',
  },
  nodeEnv: process.env.NODE_ENV || 'development',
});
