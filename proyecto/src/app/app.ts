import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatosPedido, Pedido } from './pedido';

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  formulario: DatosPedido = this.nuevoFormulario();
  pedidos = signal<Pedido[]>([]);
  errorListado = signal('');
  errorRegistro = signal('');
  cargando = signal(true);
  guardando = signal(false);

  ngOnInit() {
    this.cargarPedidos();
  }

  async cargarPedidos() {
    this.cargando.set(true);
    this.errorListado.set('');
    try {
      const respuesta = await fetch('/pedidos');
      if (!respuesta.ok) {
        this.errorListado.set('No se pudo cargar el listado.');
        return;
      }
      const pedidos = await respuesta.json();
      this.pedidos.set(pedidos);
    } catch {
      this.errorListado.set('No se pudo cargar el listado.');
    } finally {
      this.cargando.set(false);
    }
  }

  async registrar() {
    if (this.guardando()) {
      return;
    }
    this.guardando.set(true);
    this.errorRegistro.set('');
    try {
      const respuesta = await fetch('/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.formulario),
      });
      if (!respuesta.ok) {
        const datos = await respuesta.json();
        this.errorRegistro.set(datos.error || 'No se pudo registrar el pedido.');
        return;
      }
      this.formulario = this.nuevoFormulario();
      await this.cargarPedidos();
    } catch {
      this.errorRegistro.set('No se pudo registrar el pedido.');
    } finally {
      this.guardando.set(false);
    }
  }

  private nuevoFormulario(): DatosPedido {
    return { codigo: '', cliente: '', categoria: '', cantidad: null, precio_unitario: null };
  }
}
