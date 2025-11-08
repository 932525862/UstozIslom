import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SuccessModal = ({ isOpen, onClose }: SuccessModalProps) => {
  const handleSubscribe = () => {
    // Replace with your actual Telegram channel link
    window.open("https://t.me/jarnomaaiwebinar", "_blank");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border text-center">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="w-16 h-16 text-accent" />
          </div>
          <DialogTitle className="text-2xl font-bold text-center">
            Habar muvaffaqiyatli yuborildi!
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <p className="text-muted-foreground">
            Tez orada siz bilan bog'lanamiz. Kurs haqida ko'proq ma'lumotlar olish uchun
            kanalimizga obuna bo'ling.
          </p>
          <Button
            onClick={handleSubscribe}
            className="w-full bg-gradient-accent hover:opacity-90 transition-opacity"
          >
            Obuna bo'lish
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
