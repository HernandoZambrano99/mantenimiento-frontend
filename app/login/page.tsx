"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Wrench } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearAuthError, hydrate, login } from "@/store/authSlice";
import { loginSchema, type LoginFormValues } from "@/lib/validation/schemas";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { status, error, token, hydrated } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (!hydrated) dispatch(hydrate());
  }, [hydrated, dispatch]);

  useEffect(() => {
    if (hydrated && token) router.replace("/board");
  }, [hydrated, token, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  async function onSubmit(values: LoginFormValues) {
    const result = await dispatch(login(values));
    if (login.fulfilled.match(result)) router.replace("/board");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-600 text-white">
            <Wrench className="h-6 w-6" />
          </span>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Mantenimiento
          </h1>
          <p className="text-sm text-slate-500">
            Inicia sesión para gestionar tus tareas
          </p>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => error && dispatch(clearAuthError())}
          className="flex flex-col gap-4"
        >
          <Input
            label="Usuario"
            autoComplete="username"
            error={errors.username?.message}
            {...register("username")}
          />
          <Input
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password")}
          />
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/50 dark:text-red-300">
              {error}
            </p>
          )}
          <Button
            type="submit"
            loading={status === "loading"}
            className="mt-1 w-full"
          >
            Ingresar
          </Button>
        </form>
      </div>
    </div>
  );
}
