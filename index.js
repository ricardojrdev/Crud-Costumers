const express = require('express')
const dotenv = require('dotenv')
const cliente = require('./config/db.js')

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"

const app = express()
app.use(express.json())

app.get('/', async (req, res) => {
  try {
    const { data, error } = await cliente.from('Customer').select('*')
    if (error) return res.status(400).send(error.message)
    res.send(data)
  } catch (error) {
    res.status(500).send('erro ao listar')
  }
})

app.get('/:nome', async (req, res) => {
  const nome = req.params.nome
  try {
    const { data, error } = await cliente
      .from('Customer')
      .select('*')
      .eq('customer_name', nome)
      .single()
    if (error) return res.status(400).send(error.message)
    if (!data) return res.status(404).send('não encontrado')
    res.send(data)
  } catch (error) {
    res.status(500).send('erro ao buscar')
  }
})

app.post('/', async (req, res) => {
  try {
    const { data, error } = await cliente
      .from('Customer')
      .insert([req.body])
      .select()
      .single()
    if (error) return res.status(400).send(error.message)
    res.status(201).send(data)
  } catch (error) {
    res.status(500).send('erro ao criar')
  }
})

app.put('/:nome', async (req, res) => {
  const nome = req.params.nome
  try {
    const { data, error } = await cliente
      .from('Customer')
      .update(req.body)
      .eq('customer_name', nome)
      .select()
      .single()
    if (error) return res.status(400).send(error.message)
    if (!data) return res.status(404).send('não encontrado')
    res.send(data)
  } catch (error) {
    res.status(500).send('erro ao atualizar')
  }
})

app.delete('/:nome', async (req, res) => {
  const nome = req.params.nome
  try {
    const { error } = await cliente
      .from('Customer')
      .delete()
      .eq('customer_name', nome)
    if (error) return res.status(400).send(error.message)
    res.send('deletado')
  } catch (error) {
    res.status(500).send('erro ao deletar')
  }
})

const porta = process.env.PORTA
app.listen(porta, () => {
  console.log(`executando ... http://localhost:${porta}`)
})
