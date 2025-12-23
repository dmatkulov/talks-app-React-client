import React from 'react';
import { useForm } from 'react-hook-form';
import Input from '@/components/input';
import { Link } from '@heroui/react';
import Button from '@/components/button';

interface Props {
  setSelected: (value: string) => void;
}

type Login = {
  email: string;
  password: string;
};

const Login = ({ setSelected }: Props) => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<Login>({
    mode: 'onChange',
    reValidateMode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  return (
    <form className="flex flex-col gap-4">
      <Input
        control={control}
        name="email"
        label="Label"
        type="email"
        required="Обязательное поле"
      />
      <Input
        control={control}
        name="password"
        label="Пароль"
        type="зфыыцщкв"
        required="Обязательное поле"
      />
      <p className="text-center text-small">
        Нет аккаунта?
        <br />
        <Link
          size="sm"
          className="cursor-pointer"
          onPress={() => setSelected('sign-up')}
        >
          Зарегистрируйтесь
        </Link>
      </p>
      <div className="flex gap-2 justify-end">
        <Button fullWidth color="primary" type="submit">
          Войти
        </Button>
      </div>
    </form>
  );
};

export default Login;
