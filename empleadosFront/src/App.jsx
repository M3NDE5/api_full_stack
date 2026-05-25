import { useEffect, useMemo, useState } from 'react'
import { createEmployee, deleteEmployee, listEmployees, updateEmployee } from './api/empleados'

const emptyForm = {
  dni: '',
  nombres: '',
  apellidos: '',
  cargo: '',
  salario: '',
  fecha_contratacion: '',
  telefono: '',
  correo: '',
  activo: true,
}

function money(value) {
  const amount = Number(value || 0)
  return amount.toLocaleString('es-CO', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function App() {
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function loadEmployees(currentSearch = search) {
    setLoading(true)
    setError('')

    try {
      const data = await listEmployees(currentSearch)
      setEmployees(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message || 'No se pudo cargar la lista.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEmployees()
  }, [])

  const stats = useMemo(() => {
    const total = employees.length
    const totalSalary = employees.reduce((sum, employee) => sum + Number(employee.salario || 0), 0)
    const averageSalary = total ? totalSalary / total : 0

    return {
      total,
      totalSalary,
      averageSalary,
    }
  }, [employees])

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function startEdit(employee) {
    setEditingId(employee.id)
    setForm({
      dni: employee.dni,
      nombres: employee.nombres,
      apellidos: employee.apellidos,
      cargo: employee.cargo,
      salario: employee.salario,
      fecha_contratacion: employee.fecha_contratacion,
      telefono: employee.telefono || '',
      correo: employee.correo || '',
      activo: Boolean(employee.activo),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setEditingId(null)
    setForm(emptyForm)
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')

    const payload = {
      dni: form.dni.trim(),
      nombres: form.nombres.trim(),
      apellidos: form.apellidos.trim(),
      cargo: form.cargo.trim(),
      salario: form.salario,
      fecha_contratacion: form.fecha_contratacion,
      telefono: form.telefono.trim(),
      correo: form.correo.trim(),
      activo: form.activo,
    }

    try {
      if (editingId) {
        await updateEmployee(editingId, payload)
      } else {
        await createEmployee(payload)
      }

      resetForm()
      await loadEmployees()
    } catch (err) {
      setError(err.message || 'No se pudo guardar el empleado.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(employee) {
    const confirmed = window.confirm(`Eliminar a ${employee.nombres} ${employee.apellidos}?`)
    if (!confirmed) {
      return
    }

    setError('')

    try {
      await deleteEmployee(employee.id)
      await loadEmployees()
      if (editingId === employee.id) {
        resetForm()
      }
    } catch (err) {
      setError(err.message || 'No se pudo eliminar el empleado.')
    }
  }

  async function handleSearch(event) {
    event.preventDefault()
    await loadEmployees(search)
  }

  return (
    <div className="shell">
      

      <section className="hero card">
        <div className="hero-copy">
          <h1>Panel Administrativo de RR.HH.</h1>
          <p>
            Plataforma moderna para gestionar empleados en tiempo real. Crea, actualiza, elimina y visualiza 
            tu equipo de trabajo con una interfaz intuitiva y responsive.
          </p>
        </div>

        <div className="hero-grid">
          <div className="stat">
            <span>👥 Total Empleados</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="stat">
            <span>💰 Suma de Salarios</span>
            <strong>${money(stats.totalSalary)}</strong>
          </div>
          <div className="stat">
            <span>📊 Promedio Salarial</span>
            <strong>${money(stats.averageSalary)}</strong>
          </div>
        </div>
      </section>

      <section className="layout-grid">
        <article className="card form-card">
          <div className="page-title">
            <div>
              <h2>{editingId ? '✏️ Editar Empleado' : '➕ Nuevo Empleado'}</h2>
              <p>Completa el formulario para {editingId ? 'actualizar' : 'registrar'} un empleado en el sistema.</p>
            </div>
          </div>

          <form className="form-grid" onSubmit={handleSubmit}>
            <label className="field">
              <span>🆔 DNI</span>
              <input
                type="text"
                name="dni"
                value={form.dni}
                onChange={handleChange}
                placeholder="Ej: 1234567890"
                required
              />
            </label>

            <label className="field">
              <span>👤 Nombres</span>
              <input
                type="text"
                name="nombres"
                value={form.nombres}
                onChange={handleChange}
                placeholder="Ej: Juan"
                required
              />
            </label>

            <label className="field">
              <span>👥 Apellidos</span>
              <input
                type="text"
                name="apellidos"
                value={form.apellidos}
                onChange={handleChange}
                placeholder="Ej: Pérez García"
                required
              />
            </label>

            <label className="field">
              <span>💼 Cargo</span>
              <input
                type="text"
                name="cargo"
                value={form.cargo}
                onChange={handleChange}
                placeholder="Ej: Desarrollador"
                required
              />
            </label>

            <label className="field field-full">
              <span>💵 Salario</span>
              <input
                type="number"
                name="salario"
                value={form.salario}
                onChange={handleChange}
                placeholder="Ej: 2500000.00"
                min="0.01"
                step="0.01"
                required
              />
            </label>

            <label className="field">
              <span>📅 Fecha de Contratación</span>
              <input
                type="date"
                name="fecha_contratacion"
                value={form.fecha_contratacion}
                onChange={handleChange}
                required
              />
            </label>

            <label className="field">
              <span>📱 Teléfono</span>
              <input
                type="text"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                placeholder="Ej: 3001234567"
              />
            </label>

            <label className="field">
              <span>📧 Correo Electrónico</span>
              <input
                type="email"
                name="correo"
                value={form.correo}
                onChange={handleChange}
                placeholder="usuario@empresa.com"
              />
            </label>

            <label className="field field-full">
              <span>📊 Estado</span>
              <div className="checkbox-wrap">
                <input
                  type="checkbox"
                  name="activo"
                  checked={form.activo}
                  onChange={handleChange}
                />
                <span>Empleado Activo</span>
              </div>
            </label>

            <div className="footer-actions field-full">
              <button className="button" type="submit" disabled={saving}>
                {saving ? '⏳ Guardando...' : editingId ? '💾 Actualizar' : '✅ Guardar'}
              </button>
              <button className="button-secondary" type="button" onClick={resetForm}>
                🗑️ Limpiar
              </button>
            </div>
          </form>
        </article>

        <article className="card table-card">
          <div className="toolbar">
            <form className="search-form" onSubmit={handleSearch}>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="🔍 Busca por DNI, nombre, apellido o cargo..."
              />
              <button className="button-secondary" type="submit">
                Buscar
              </button>
            </form>
          </div>

          {error ? <div className="message error">❌ {error}</div> : null}

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>DNI</th>
                  <th>Nombre Completo</th>
                  <th>Cargo</th>
                  <th>Salario</th>
                  <th>Contratación</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="8">
                      <div className="empty-state">⏳ Cargando empleados...</div>
                    </td>
                  </tr>
                ) : employees.length ? (
                  employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>#{employee.id}</td>
                      <td><strong>{employee.dni}</strong></td>
                      <td>
                        <strong>{employee.nombres} {employee.apellidos}</strong>
                      </td>
                      <td>{employee.cargo}</td>
                      <td>${money(employee.salario)}</td>
                      <td>{employee.fecha_contratacion}</td>
                      <td>{employee.activo ? '✅ Activo' : '❌ Inactivo'}</td>
                      <td>
                        <div className="actions">
                          <button className="button-secondary" type="button" onClick={() => startEdit(employee)}>
                            Editar
                          </button>
                          <button className="button-danger" type="button" onClick={() => handleDelete(employee)}>
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8">
                      <div className="empty-state">📭 No hay empleados registrados. ¡Crea uno nuevo!</div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </div>
  )
}

export default App