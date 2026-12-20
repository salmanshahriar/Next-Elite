'use client';

import TextLink from '@/components/shared/text-link';
import { Button } from '@/components/ui/button';
import { DocumentTitle } from '@/components/shared/document-title';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import InputError from '@/components/ui/input-error';
import { Label } from '@/components/ui/label';
import { GoogleIcon } from '@/components/icons/google-icon';
import { PasswordInput } from '@/components/ui/password-input';
import { lazyResolver } from '@/libs/lazy-resolver';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { type DemoAccount } from '@/_demo(DELETE)/auth/accounts';
import DemoCredentials from '@/_demo(DELETE)/auth/demo-credentials';
import { signInWithDemoFallback } from '@/_demo(DELETE)/auth/sign-in';
import { useAuth } from '../../features/auth/hooks/auth-provider';
import type { LoginInput } from '../../features/auth/schemas/login';

const resolver = lazyResolver<LoginInput>(
  async () => (await import('../../features/auth/schemas/login')).loginResolver,
);

const LoginForm = () => {
  const t = useTranslations('auth.login');
  const tErrors = useTranslations('errors');
  const router = useRouter();
  const {
    signIn,
    signUp,
    signInWithGoogle,
    isGoogleEnabled,
    isDemoMode,
    user,
  } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const emailErrorId = useId();
  const passwordErrorId = useId();

  const form = useForm<LoginInput>({
    resolver,
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    try {
      if (isDemoMode) {
        await signInWithDemoFallback(
          { signIn, signUp },
          values.email,
          values.password,
        );
      } else {
        await signIn(values.email, values.password);
      }
      router.replace('/dashboard');
      router.refresh();
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : t('invalidCredentials'),
      );
      form.setValue('password', '');
    }
  });

  const handleDemoSelect = (account: DemoAccount) => {
    form.reset({ email: account.email, password: account.password });
    form.clearErrors();
    setServerError(null);
  };

  if (user) return null;

  const formError =
    serverError ?? (form.formState.errors.root ? tErrors('generic') : null);
  const emailError = form.formState.errors.email?.message;
  const passwordError = form.formState.errors.password?.message;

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
                <Label htmlFor="email">{t('email')}</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  autoFocus
                  required
                  placeholder="email@example.com"
                  aria-invalid={!!emailError}
                  aria-describedby={emailError ? emailErrorId : undefined}
                  {...form.register('email')}
                />
                <InputError id={emailErrorId} message={emailError} />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">{t('password')}</Label>
                <PasswordInput
                  id="password"
                  autoComplete="current-password"
                  required
                  placeholder={t('passwordPlaceholder')}
                  aria-invalid={!!passwordError}
                  aria-describedby={passwordError ? passwordErrorId : undefined}
                  {...form.register('password')}
                />
                <InputError id={passwordErrorId} message={passwordError} />
              </div>

              {formError && (
                <p className="text-sm text-destructive" role="alert">
                  {formError}
                </p>
              )}

              <TextLink
                href="/password-reset"
                className="ms-auto text-xs text-primary sm:text-sm"
              >
                {t('forgotPassword')}
              </TextLink>

              <Button type="submit" loading={form.formState.isSubmitting}>
                {t('submit')}
              </Button>

              {isGoogleEnabled && (
                <>
                  <div className="relative my-2 flex items-center justify-center">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border/60" />
                    </div>
                    <span className="relative bg-background px-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      {t('orContinueWith')}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full gap-2"
                    onClick={() => signInWithGoogle()}
                    loading={form.formState.isSubmitting}
                  >
                    <GoogleIcon className="h-4 w-4 shrink-0" />
                    {t('signInWithGoogle')}
                  </Button>
                </>
              )}
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t('noAccount')}{' '}
            <TextLink href="/register" className="text-primary">
              {t('signUp')}
            </TextLink>
          </p>

          {isDemoMode && <DemoCredentials onSelect={handleDemoSelect} />}
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginForm;
