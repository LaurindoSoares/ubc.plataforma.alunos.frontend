import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Student } from "@/services/studentService";

interface Props {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: number) => void;
  onView: (id: number) => void;
}

export default function StudentTable({
  students,
  onEdit,
  onDelete,
  onView,
}: Props) {
  if (students.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
        <p className="text-lg font-medium">Nenhum aluno encontrado</p>
        <p className="text-sm">Clique em "Novo Aluno" para começar.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card overflow-auto flex-1 min-h-0">
      <Table>
        <TableHeader className="sticky top-0 bg-card z-10">
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead className="w-[70px] text-center">Idade</TableHead>
            <TableHead className="w-[70px] text-center">Série</TableHead>
            <TableHead className="w-[90px] text-center">Nota Média</TableHead>
            <TableHead>Endereço</TableHead>
            <TableHead>Nome do Pai</TableHead>
            <TableHead>Nome da Mãe</TableHead>
            <TableHead className="w-[120px] text-center">Ações</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {students.map((s) => (
            <TableRow key={s.id}>
              <TableCell className="font-medium">{s.nome}</TableCell>
              <TableCell className="text-center">{s.idade}</TableCell>
              <TableCell className="text-center">{s.serie}</TableCell>
              <TableCell className="text-center">{s.notaMedia}</TableCell>
              <TableCell>{s.endereco}</TableCell>
              <TableCell>{s.nomePai}</TableCell>
              <TableCell>{s.nomeMae}</TableCell>

              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => s.id && onView(s.id)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(s)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive"
                    onClick={() => s.id && onDelete(s.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}