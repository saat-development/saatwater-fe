import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

function App() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginForm) => {
    console.log('Login Data:', data);
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-80 flex-col gap-4"
      >
        <h1 className="text-3xl font-bold text-blue-500">SAAT Water Login</h1>

        <input
          {...register('email')}
          placeholder="Email"
          className="border p-2"
        />

        {errors.email && <p className="text-red-500">{errors.email.message}</p>}

        <input
          {...register('password')}
          type="password"
          placeholder="Password"
          className="border p-2"
        />

        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}

        <Button type="submit">Login</Button>
      </form>
    </div>
  );
}

export default App;
