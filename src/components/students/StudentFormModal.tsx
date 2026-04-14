import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { Student } from "@/services/studentService";
import { toInputDateValue, toISODateString } from "@/lib/dateUtils";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (student: Student) => void;
  initialData: Student | null;
}

const emptyForm: Student = {
  id: null,
  nome: "",
  idade: "",
  serie: "",
  notaMedia: "",
  endereco: "",
  nomePai: "",
  nomeMae: "",
  dataNascimento: "",
};

export default function StudentFormModal({ open, onClose, onSave, initialData }: Props) {
  const [form, setForm] = useState<Student>(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        ...initialData,
        dataNascimento: toInputDateValue(initialData.dataNascimento),
      });
    } else {
      setForm({ ...emptyForm });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[540px] max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{form.id ? "Editar Aluno" : "Novo Aluno"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome</Label>
            <Input id="nome" name="nome" value={form.nome} onChange={handleChange} placeholder="Nome completo" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="idade">Idade</Label>
              <Input id="idade" name="idade" type="number" value={form.idade} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="serie">Série</Label>
              <Input id="serie" name="serie" type="number" value={form.serie} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notaMedia">Nota Média</Label>
              <Input id="notaMedia" name="notaMedia" type="number" step="0.1" value={form.notaMedia} onChange={handleChange} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dataNascimento">Data de Nascimento</Label>
            <Input id="dataNascimento" name="dataNascimento" type="date" value={form.dataNascimento} onChange={handleChange} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="endereco">Endereço</Label>
            <Input id="endereco" name="endereco" value={form.endereco} onChange={handleChange} placeholder="Endereço completo" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="nomePai">Nome do Pai</Label>
              <Input id="nomePai" name="nomePai" value={form.nomePai} onChange={handleChange} placeholder="Nome do pai" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nomeMae">Nome da Mãe</Label>
              <Input id="nomeMae" name="nomeMae" value={form.nomeMae} onChange={handleChange} placeholder="Nome da mãe" />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button onClick={() => onSave({
            ...form,
            idade: Number(form.idade),
            serie: Number(form.serie),
            notaMedia: Number(form.notaMedia),
            dataNascimento: toISODateString(form.dataNascimento),
          })}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
