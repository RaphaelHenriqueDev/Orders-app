import { Sequelize } from 'sequelize'

const sequelize = new Sequelize({
  host: 'localhost',
  dialect: 'sqlite',
  storage: './db/Orders.sqlite',
})

try {
  sequelize.authenticate()
  console.log('Conectado com sucesso')
} catch (error) {
  console.log(`Não foi possível conectar: ${error}`)
}

export default sequelize
