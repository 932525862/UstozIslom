import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface VideoOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoOrderModal = ({ isOpen, onClose }: VideoOrderModalProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [duration, setDuration] = useState(""); // ✅ yangi state
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const TELEGRAM_BOT_TOKEN = "8515013910:AAF3BsqVr5xJ7xPJ2tEMFPRqcqkNpRIJcGc";
  const CHAT_ID = "-1003199005903";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const message = `
📹 *Video buyurtma!*
👤 Ism: ${name}
📞 Telefon: ${phone}
⏱️ Video vaqti: ${duration}
📝 Tavsif: ${description}
    `;

    try {
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "Markdown",
        }),
      });

      const data = await res.json();
      if (!data.ok) throw new Error("Telegramga yuborishda xatolik yuz berdi");

      toast({
        title: "Muvaffaqiyatli yuborildi!",
        description: "Tez orada siz bilan bog'lanamiz.",
      });

      setName("");
      setPhone("");
      setDescription("");
      setDuration("");
      onClose();
    } catch (error) {
      toast({
        title: "Xatolik",
        description: "Ma'lumotlarni yuborishda xatolik yuz berdi.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Video buyurtma berish
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Ism */}
          <div className="space-y-2">
            <Label htmlFor="name">Ismingiz</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-secondary border-border"
            />
          </div>

          {/* Telefon */}
          <div className="space-y-2">
            <Label htmlFor="phone">Telefon raqamingiz</Label>
            <Input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="bg-secondary border-border"
            />
          </div>

          {/* ✅ Video vaqti (select) */}
          <div className="space-y-2">
            <Label htmlFor="duration">Video vaqti</Label>
            <select
              id="duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
              className="w-full bg-secondary border border-border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Tanlang</option>
              <option value="8 soniyagacha — 80 000 so‘m">8 soniyagacha — 80 000 so‘m</option>
              <option value="16 soniyagacha — 120 000 so‘m">16 soniyagacha — 120 000 so‘m</option>
              <option value="24 soniyagacha — 150 000 so‘m">24 soniyagacha — 150 000 so‘m</option>
              <option value="32 soniyagacha — 200 000 so‘m">32 soniyagacha — 200 000 so‘m</option>
              <option value="40 soniyagacha — 230 000 so‘m">40 soniyagacha — 230 000 so‘m</option>
              <option value="1 daqiqalik video — 300 000 so‘m">1 daqiqalik video — 300 000 so‘m</option>
            </select>
          </div>

          {/* Tavsif */}
          <div className="space-y-2">
            <Label htmlFor="description">Hohlayotgan videoyingiz haqida qisqacha ma'lumot</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              className="bg-secondary border-border resize-none"
            />
          </div>

          {/* Tugma */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
          >
            {isLoading ? "Yuborilmoqda..." : "Yuborish"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
