import Order from '../models/Order.js'
import Item from '../models/Item.js'

class OrderController {
  // Criar pedido
  static async createOrder(req, res) {
    try {
      const { numeroPedido, valorTotal, dataCriacao, items } = req.body

      // cria pedido
      const order = await Order.create({
        numeroPedido,
        valorTotal,
        dataCriacao,
      })

      // cria itens do pedido
      if (items && items.length > 0) {
        const mappedItems = items.map((item) => ({
          orderId: order.id,
          idItem: item.idItem,
          quantidadeItem: item.quantidadeItem,
          valorItem: item.valorItem,
        }))

        await Item.bulkCreate(mappedItems)
      }

      return res.status(201).json({
        message: 'Pedido criado com sucesso',
        order,
      })
    } catch (error) {
      console.log(error)

      return res.status(500).json({
        error: error.message,
        details: error.errors,
      })
    }
  }

  // Buscar todos pedidos
  static async listOrder(req, res) {
    try {
      const orders = await Order.findAll({
        include: Item,
      })

      return res.status(200).json(orders)
    } catch (error) {
      return res.status(500).json({
        error: error.message,
      })
    }
  }

  // Buscar pedido por numero
  static async getByOrderNumber(req, res) {
    try {
      const { numeroPedido } = req.params

      const order = await Order.findOne({
        where: { numeroPedido },
        include: Item,
      })

      if (!order) {
        return res.status(404).json({
          message: 'Pedido não encontrado',
        })
      }

      return res.status(200).json(order)
    } catch (error) {
      return res.status(500).json({
        error: error.message,
      })
    }
  }

  // Atualizar pedido
  static async updateOrder(req, res) {
    try {
      const { numeroPedido } = req.params
      const { valorTotal } = req.body

      const order = await Order.findOne({
        where: { numeroPedido },
      })

      if (!order) {
        return res.status(404).json({
          message: 'Pedido não encontrado',
        })
      }

      order.valorTotal = valorTotal

      await order.save()

      return res.status(200).json({
        message: 'Pedido atualizado',
        order,
      })
    } catch (error) {
      return res.status(500).json({
        error: error.message,
      })
    }
  }

  // Deletar pedido
  static async deleteOrder(req, res) {
    try {
      const { numeroPedido } = req.params

      const order = await Order.findOne({
        where: { numeroPedido },
      })

      if (!order) {
        return res.status(404).json({
          message: 'Pedido não encontrado',
        })
      }

      await Item.destroy({
        where: { orderId: order.id },
      })

      await order.destroy()

      return res.status(200).json({
        message: 'Pedido removido com sucesso',
      })
    } catch (error) {
      return res.status(500).json({
        error: error.message,
      })
    }
  }
}

export default OrderController
