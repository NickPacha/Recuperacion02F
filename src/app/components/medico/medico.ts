import { Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Medico } from '../../models/medico';
import { Especialidad } from '../../models/especialidad';
import { MedicoService } from '../../services/medico';
import { EspecialidadService } from '../../services/especialidad';

@Component({
  selector: 'app-medico',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './medico.html'
})
export class MedicoComponent implements OnInit {
  private fb = inject(FormBuilder);
  private medicoService = inject(MedicoService);
  private especialidadService = inject(EspecialidadService);

  medicos: Medico[] = [];
  especialidades: Especialidad[] = [];

  tituloModal = 'Nuevo Médico';
  editId: number | null = null;

  form = this.fb.group({
    cmp: ['', [Validators.required, Validators.maxLength(9)]],
    nombres: ['', [Validators.required, Validators.minLength(3)]],
    apellidos: ['', [Validators.required, Validators.minLength(3)]],
    idespecialidad: [null, [Validators.required]],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  ngOnInit() {
    this.listar();
    this.listarEspecialidades();
  }

  listar() {
    this.medicoService.listar().subscribe({
      next: (data) => (this.medicos = data),
      error: (err) => console.error('Error al listar médicos:', err),
    });
  }

  listarEspecialidades() {
    this.especialidadService.listar().subscribe({
      next: (data) => (this.especialidades = data),
      error: (err) => console.error('Error al listar especialidades:', err),
    });
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Médico';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(m: Medico) {
    this.tituloModal = 'Editar Médico';
    this.editId = m.idmedico!;
    this.form.patchValue({
      cmp: m.cmp,
      nombres: m.nombres,
      apellidos: m.apellidos,
      idespecialidad: m.idespecialidad,
    });
    this.showModal();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar médico?')) {
      this.medicoService.eliminar(id).subscribe(() => this.listar());
    }
  }

  guardar() {
    if (this.form.invalid) return;

    const dto: Medico = {
      idmedico: this.editId ?? undefined,
      cmp: this.form.value.cmp!,
      nombres: this.form.value.nombres!,
      apellidos: this.form.value.apellidos!,
      idespecialidad: this.form.value.idespecialidad!,
    };

    const obs = this.editId
      ? this.medicoService.actualizar(this.editId, dto)
      : this.medicoService.crear(dto);

    obs.subscribe({
      next: () => {
        this.hideModal();
        this.listar();
      },
      error: (err) => {
        console.error('Error al guardar médico:', err);
        alert('Error al guardar médico. Verifique los datos.');
      },
    });
  }

  private showModal() {
    const m = this.modalRef.nativeElement;
    // @ts-ignore
    this.bsModal = new bootstrap.Modal(m);
    this.bsModal.show();
  }

  private hideModal() {
    if (this.bsModal) this.bsModal.hide();
  }
}
