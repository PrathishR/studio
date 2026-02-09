'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

type ResetPasswordDialogProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  email: string;
};

export function ResetPasswordDialog({ isOpen, setIsOpen, email }: ResetPasswordDialogProps) {
  const { toast } = useToast();

  const handleResetPassword = () => {
    // NOTE: In a real app with Firebase Auth, you would call Firebase's 
    // sendPasswordResetEmail function here.

    toast({
      title: 'Password Reset Email Sent',
      description: `If an account exists for ${email}, a password reset link has been sent.`,
    });
    setIsOpen(false);
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Reset Your Password?</AlertDialogTitle>
          <AlertDialogDescription>
            A password reset link will be sent to{' '}
            <strong className="font-medium text-foreground">{email}</strong>. Please check your
            inbox to proceed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleResetPassword}>Send Reset Email</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
