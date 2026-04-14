import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import StudentTable from "./StudentTable";
import StudentFormModal from "./StudentFormModal";
import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  type Student,
} from "@/services/studentService";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export default function StudentList() {
  const [data, setData] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const [openForm, setOpenForm] = useState(false);
  const [selected, setSelected] = useState<Student | null>(null);

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [openDelete, setOpenDelete] = useState(false);

  const [studentDetails, setStudentDetails] = useState<Student | null>(null);
  const [openDetails, setOpenDetails] = useState(false);

  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await getStudents();
      setData(res.data);
    } catch {
      toast.error("Erro ao carregar alunos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (student: Student) => {
    try {
      const { id, ...payload } = student;
      await createStudent(payload);
      toast.success("Aluno criado!");
      setOpenForm(false);
      load();
    } catch {
      toast.error("Erro ao criar aluno");
    }
  };

  const handleUpdate = async (student: Student) => {
    try {
      if (!student.id) return;
      await updateStudent(student.id, student);
      toast.success("Aluno atualizado!");
      setOpenForm(false);
      setSelected(null);
      load();
    } catch {
      toast.error("Erro ao atualizar aluno");
    }
  };

  const handleEdit = (student: Student) => {
    setSelected(student);
    setOpenForm(true);
  };

  const handleView = async (id: number) => {
    try {
      const res = await getStudentById(id);
      setStudentDetails(res.data);
      setOpenDetails(true);
    } catch {
      toast.error("Erro ao buscar aluno");
    }
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
    setOpenDelete(true);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteStudent(deleteId);
      toast.success("Aluno excluído!");
      load();
    } catch {
      toast.error("Erro ao excluir aluno");
    } finally {
      setOpenDelete(false);
      setDeleteId(null);
    }
  };

  const filteredData = data.filter((s) =>
    s.nome.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Estudantes</h1>
          <p className="text-sm text-muted-foreground">
            Gerencie os alunos cadastrados
          </p>
        </div>

        <div className="flex gap-2">
          <input
            placeholder="Buscar aluno..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <Button
            onClick={() => {
              setSelected(null);
              setOpenForm(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Novo
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="animate-spin" />
        </div>
      ) : (
        <StudentTable
          students={filteredData}
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
        />
      )}

      <StudentFormModal
        open={openForm}
        onClose={() => {
          setOpenForm(false);
          setSelected(null);
        }}
        onSave={(student) => {
          if (student.id) {
            handleUpdate(student);
          } else {
            handleCreate(student);
          }
        }}
        initialData={selected}
      />

      <Dialog open={openDelete} onOpenChange={setOpenDelete}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar exclusão</DialogTitle>
          </DialogHeader>

          <p>Tem certeza que deseja excluir este aluno?</p>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setOpenDelete(false);
                setDeleteId(null);
              }}
            >
              Cancelar
            </Button>

            <Button variant="destructive" onClick={confirmDelete}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={openDetails} onOpenChange={setOpenDetails}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalhes do Aluno</DialogTitle>
          </DialogHeader>

          {studentDetails && (
            <div className="space-y-2 text-sm">
              <p><b>Nome:</b> {studentDetails.nome}</p>
              <p><b>Idade:</b> {studentDetails.idade}</p>
              <p><b>Série:</b> {studentDetails.serie}</p>
              <p><b>Nota Média:</b> {studentDetails.notaMedia}</p>
              <p><b>Endereço:</b> {studentDetails.endereco}</p>
              <p><b>Pai:</b> {studentDetails.nomePai}</p>
              <p><b>Mãe:</b> {studentDetails.nomeMae}</p>
              <p><b>Nascimento:</b> {new Date(studentDetails.dataNascimento).toLocaleDateString("pt-BR")}</p>
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setOpenDetails(false)}>Fechar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}