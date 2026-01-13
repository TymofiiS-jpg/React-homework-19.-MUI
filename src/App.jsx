import { Typography } from "antd";
import UserForm from "./components/UseForm";
import styles from "./App.module.css";

const { Title } = Typography;

function App() {
  return (
    <div className={styles.container}>
      <Title level={2} className={styles.title}>
        Ant Design + Vite
      </Title>

      <UserForm />
    </div>
  );
}

export default App;
