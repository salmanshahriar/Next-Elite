'use client';

import TextLink from '@/components/shared/text-link';
import { Button } from '@/components/ui/button';
import { DocumentTitle } from '@/components/shared/document-title';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import InputError from '@/components/ui/input-error';
import { Label } from '@/components/ui/label';
import { PasswordInput } from '@/components/ui/password-input';
import { lazyResolver } from '@/libs/lazy-resolver';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../features/auth/hooks/auth-provider';
import type { RegisterInput } from '../../features/auth/schemas/register';

const resolver = lazyResolver<RegisterInput>(
  async () =>
    (await import('../../features/auth/schemas/register')).registerResolver,
);

const RegisterForm = () => {
  const t = useTranslations('auth.register');
  const tErrors = useTranslations('errors');
  const tLogin = useTranslations('auth.login');
  const router = useRouter();
  const { signUp, user } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const nameErrorId = useId();
  const emailErrorId = useId();
  const passwordErrorId = useId();
  const confirmErrorId = useId();

  const form = useForm<RegisterInput>({
    resolver,
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    try {
      await signUp({
        email: values.email,
        password: values.password,
        name: values.name,
      });
      router.replace('/dashboard');
      router.refresh();
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : t('signUpFailed'),
      );
    }
  });

  if (user) return null;

  const formError =
    serverError ?? (form.formState.errors.root ? tErrors('generic') : null);

  const errors = form.formState.errors;

  return (
    <div className="flex w-full items-center justify-center py-4">
      <DocumentTitle title={t('title')} />
      <Card
        flat
        className="w-full max-w-md border-0 bg-transparent pb-4 shadow-none"
      >
        <CardHeader className="flex flex-row items-center justify-center px-4">
          <CardTitle as="h1" className="text-center text-2xl">
            {t('title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex flex-col gap-4 sm:gap-6"
            onSubmit={onSubmit}
            noValidate
          >
            <div className="grid gap-4 sm:gap-6">
              <div className="grid gap-2">
                <Label htmlFor="name">{t('name')}</Label>
                <Input
                  id="name"
                  type="text"
                  autoComplete="name"
                  autoFocus
                  required
                  placeholder={t('namePlaceholder')}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? nameErrorId : undefined}
                  {...form.register('name')}
                />
                <InputError id={nameErrorId} message={errors.name?.message} />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">{tLogin('email')}</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  placeholder="email@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? emailErrorId : undefined}
                  {...form.register('email')}
                />
                <InputError id={emailErrorId} message={errors.email?.message} />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">{tLogin('password')}</Label>
                <PasswordInput
                  id="password"
                  autoComplete="new-password"
                  required
                  placeholder={t('passwordPlaceholder')}
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password ? passwordErrorId : undefined
                  }
                  {...form.register('password')}
                />
                <InputError
                  id={passwordErrorId}
                  message={errors.password?.message}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="confirmPassword">{t('confirmPassword')}</Label>
                <PasswordInput
                  id="confirmPassword"
                  autoComplete="new-password"
                  required
                  placeholder={t('confirmPasswordPlaceholder')}
                  aria-invalid={!!errors.confirmPassword}
                  aria-describedby={
                    errors.confirmPassword ? confirmErrorId : undefined
                  }
                  {...form.register('confirmPassword')}
                />
                <InputError
                  id={confirmErrorId}
                  message={errors.confirmPassword?.message}
                />
              </div>

              {formError && (
                <p className="text-sm text-destructive" role="alert">
                  {formError}
                </p>
              )}

              <Button type="submit" loading={form.formState.isSubmitting}>
                {t('submit')}
              </Button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t('haveAccount')}{' '}
            <TextLink href="/login" className="text-primary">
              {tLogin('title')}
            </TextLink>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterForm;
