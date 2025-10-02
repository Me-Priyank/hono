import { Hono } from 'hono'

const app = new Hono()



app.post('/', async (c) => {
  const body = await c.req.json();
  const headers = c.req.header("Authorization");
  const query = c.req.query('params');
  console.log(body);
  console.log(headers);
  console.log(query);
  
  return c.text('Hello Hono!')
})

export default app
