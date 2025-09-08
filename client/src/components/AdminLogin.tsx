import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Shield } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface AdminLoginProps {
  open: boolean;
  onClose: () => void;
}

export default function AdminLogin({ open, onClose }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoginPending, loginError } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ username: email, password });
      toast({
        title: "ورود موفق",
        description: "به پنل مدیریت خوش آمدید",
      });
      onClose();
      window.location.href = "/admin";
    } catch (error) {
      toast({
        variant: "destructive",
        title: "خطا در ورود",
        description: "اطلاعات ورود نادرست است",
      });
    }
  };

  const handleClose = () => {
    setEmail("");
    setPassword("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-card rounded-xl max-w-md" dir="rtl">
        <DialogHeader className="text-center mb-6">
          <Shield className="text-primary text-3xl mx-auto mb-4" />
          <DialogTitle className="text-xl font-semibold">ورود به پنل مدیریت</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="admin-email" className="text-right block mb-2">ایمیل</Label>
            <Input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ایمیل"
              className="bg-background border border-border text-right"
              required
              data-testid="admin-email-input"
            />
          </div>
          <div>
            <Label htmlFor="admin-password" className="text-right block mb-2">رمز عبور</Label>
            <Input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="رمز عبور"
              className="bg-background border border-border text-right"
              required
              data-testid="admin-password-input"
            />
          </div>
          <div className="space-y-2">
            <Button
              type="submit"
              disabled={isLoginPending}
              className="w-full bg-primary text-primary-foreground hover-glow transition-all"
              data-testid="admin-login-submit"
            >
              {isLoginPending ? "در حال ورود..." : "ورود"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="w-full border border-border hover:bg-secondary transition-all"
              data-testid="admin-login-cancel"
            >
              انصراف
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
