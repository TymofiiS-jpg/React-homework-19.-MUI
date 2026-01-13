import { Input, Button, Card, Typography } from "antd";
import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import styles from "./styles.module.css";

const { Paragraph } = Typography;

function UserForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [submittedData, setSubmittedData] = useState(null);

  const onSubmit = (data) => {
    setSubmittedData(data);
  };

  return (
    <div className={styles.wrapper}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.field}>
          <label>Name</label>
          <Controller
            name="name"
            control={control}
            rules={{ required: "Enter your name" }}
            render={({ field }) => (
              <Input {...field} placeholder="Enter your name" />
            )}
          />
          {errors.name && (
            <span className={styles.error}>{errors.name.message}</span>
          )}
        </div>

        <div className={styles.field}>
          <label>Description</label>
          <Controller
            name="description"
            control={control}
            rules={{ required: "Enter description" }}
            render={({ field }) => (
              <Input.TextArea
                {...field}
                rows={4}
                placeholder="Enter your description"
              />
            )}
          />
          {errors.description && (
            <span className={styles.error}>{errors.description.message}</span>
          )}
        </div>

        <Button type="primary" htmlType="submit" block>
          Send
        </Button>
      </form>

      {submittedData && (
        <Card className={styles.card} title="Result">
          <Paragraph>
            <strong>Name:</strong> {submittedData.name}
          </Paragraph>
          <Paragraph>
            <strong>Description:</strong> {submittedData.description}
          </Paragraph>
        </Card>
      )}
    </div>
  );
}

export default UserForm;
