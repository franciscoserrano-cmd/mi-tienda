import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Stripe from 'stripe';
import path from 'path';
import { fileURLToPath } from 'url';
import bodyParser from 'body-parser';
import pool from './src/config/db.js';

dotenv.config();

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Webhook de Stripe: debe ir antes de express.json()
app.post('/webhook', bodyParser.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Error en webhook:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    console.log('Pago confirmado:', session.id);
  }

  res.json({ received: true });
});

app.use(express.json());

app.post('/crear-pago', async (req, res) => {
  try {
    const carrito = req.body.carrito;

    console.log('Carrito recibido:', carrito);

    const line_items = carrito.map(producto => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: producto.nombre,
        },
        unit_amount: producto.precio * 100,
      },
      quantity: producto.cantidad || 1,
    }));

    const baseUrl = process.env.BASE_URL || `http://localhost:${PORT}`;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items,
      success_url: `${baseUrl}/success.html`,
      cancel_url: `${baseUrl}/carrito.html`,
    });

    res.json({ url: session.url });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear pago' });
  }
});

app.get('/productos', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.id,
        p.nombre,
        p.precio,
        p.imagen,
        p.descripcion,
        c.nombre AS categoria
      FROM productos p
      JOIN categorias c 
      ON p.categoria_id = c.id
    `);

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error obteniendo productos' });
  }
});

pool.connect()
  .then(() => console.log('✅ Conectado a PostgreSQL'))
  .catch(err => console.error('Error de conexión:', err));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});