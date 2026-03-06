import express from 'express'
import sequelize from './db/conn.js'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec from './src/config/swagger.js'
import router from './routes/orderRoutes.js'

const app = express()

app.use(
  express.urlencoded({
    extended: true,
  }),
)

app.use(express.json())

// Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// Rotas
app.use('/', router)

// Banco
sequelize
  //.sync({ force: true })
  .sync()
  .then(() => {
    app.listen(3040, () => {
      console.log('Servidor rodando em http://localhost:3040')
      console.log('Swagger em http://localhost:3040/api-docs')
    })
  })
  .catch((err) => console.log(err))
