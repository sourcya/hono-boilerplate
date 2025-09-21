import type { FC } from "hono/jsx";

const Layout: FC = (props) => {
  return (
    <html>
      <body>{props.children}</body>
    </html>
  );
};

export const Message: FC<{ message: string }> = (props: {
  message: string;
}) => {
  return (
    <Layout>
      <h1>{props.message}</h1>
    </Layout>
  );
};
