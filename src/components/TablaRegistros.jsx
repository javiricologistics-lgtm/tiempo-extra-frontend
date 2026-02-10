import React, { useState } from 'react';
import { format } from 'date-fns';
import { Edit2, Save, X, Check, XCircle, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';

export default function TablaRegistros({ 
  registros, 
  isLoading, 
  onUpdate, 
  onDelete,
  onAprobar,
  onRechazar,
  isUpdating 
}) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const startEdit = (registro) => {
    setEditingId(registro.id);
    setEditData({
      fecha: registro.fecha,
      minutos: registro.minutos,
      estado: registro.estado,
      minutos_usados: registro.minutos_usados || 0
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const saveEdit = async (registro) => {
    await onUpdate(registro.id, editData);
    setEditingId(null);
    setEditData({});
  };

  const exportToExcel = () => {
    const headers = ['Fecha', 'Conductor', 'Email', 'Minutos', 'Minutos Usados', 'Estado', 'Fecha Disfrute', 'Solicitud'];
    const rows = registros.map(r => [
      r.fecha,
      r.conductor_nombre,
      r.conductor_email,
      r.minutos,
      r.minutos_usados || 0,
      r.estado,
      r.fecha_disfrute || '',
      r.solicitud_estado || 'ninguna'
    ]);
    
    const csvContent = [
      headers.join(';'),
      ...rows.map(row => row.join(';'))
    ].join('\n');
    
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `registros_minutos_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
    toast.success('Archivo exportado correctamente');
  };

  const getEstadoBadge = (estado) => {
    const styles = {
      disponible: 'bg-emerald-100 text-emerald-700',
      parcial: 'bg-amber-100 text-amber-700',
      disfrutado: 'bg-red-100 text-red-700'
    };
    const labels = {
      disponible: 'Disponible',
      parcial: 'Parcial',
      disfrutado: 'Disfrutado'
    };
    return (
      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${styles[estado] || styles.disponible}`}>
        {labels[estado] || estado}
      </span>
    );
  };

  const getSolicitudBadge = (solicitud) => {
    if (!solicitud || solicitud === 'ninguna') return null;
    const styles = {
      pendiente: 'bg-blue-100 text-blue-700',
      aprobada: 'bg-green-100 text-green-700',
      rechazada: 'bg-red-100 text-red-700'
    };
    const labels = {
      pendiente: 'Pendiente',
      aprobada: 'Aprobada',
      rechazada: 'Rechazada'
    };
    return (
      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${styles[solicitud]}`}>
        {labels[solicitud]}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-lg font-semibold text-slate-800">
          Todos los Registros ({registros.length})
        </h2>
        <Button 
          onClick={exportToExcel}
          variant="outline"
          className="rounded-xl"
        >
          <Download className="h-4 w-4 mr-2" />
          Exportar Excel
        </Button>
      </div>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>Conductor</TableHead>
              <TableHead>Minutos</TableHead>
              <TableHead>Usados</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Solicitud</TableHead>
              <TableHead>Fecha Disfrute</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto text-blue-500" />
                </TableCell>
              </TableRow>
            ) : registros.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-slate-500">
                  No hay registros
                </TableCell>
              </TableRow>
            ) : (
              registros.map((registro) => (
                <TableRow key={registro.id}>
                  <TableCell>
                    {editingId === registro.id ? (
                      <Input
                        type="date"
                        value={editData.fecha}
                        onChange={(e) => setEditData({ ...editData, fecha: e.target.value })}
                        className="w-32 h-8"
                      />
                    ) : (
                      format(new Date(registro.fecha), 'dd/MM/yyyy')
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{registro.conductor_nombre}</TableCell>
                  <TableCell>
                    {editingId === registro.id ? (
                      <Input
                        type="number"
                        value={editData.minutos}
                        onChange={(e) => setEditData({ ...editData, minutos: parseInt(e.target.value) })}
                        className="w-20 h-8"
                      />
                    ) : (
                      `${registro.minutos} min`
                    )}
                  </TableCell>
                  <TableCell>
                    {editingId === registro.id ? (
                      <Input
                        type="number"
                        value={editData.minutos_usados}
                        onChange={(e) => setEditData({ ...editData, minutos_usados: parseInt(e.target.value) })}
                        className="w-20 h-8"
                      />
                    ) : (
                      `${registro.minutos_usados || 0} min`
                    )}
                  </TableCell>
                  <TableCell>
                    {editingId === registro.id ? (
                      <Select
                        value={editData.estado}
                        onValueChange={(value) => setEditData({ ...editData, estado: value })}
                      >
                        <SelectTrigger className="w-28 h-8">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="disponible">Disponible</SelectItem>
                          <SelectItem value="parcial">Parcial</SelectItem>
                          <SelectItem value="disfrutado">Disfrutado</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      getEstadoBadge(registro.estado)
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      {getSolicitudBadge(registro.solicitud_estado)}
                      {registro.solicitud_estado === 'pendiente' && (
                        <span className="text-xs text-slate-500">
                          {registro.minutos_solicitados} min
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    {registro.fecha_solicitud_disfrute 
                      ? format(new Date(registro.fecha_solicitud_disfrute), 'dd/MM/yyyy')
                      : registro.fecha_disfrute 
                        ? format(new Date(registro.fecha_disfrute), 'dd/MM/yyyy')
                        : '-'
                    }
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      {registro.solicitud_estado === 'pendiente' && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onAprobar(registro)}
                            disabled={isUpdating}
                            className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                            title="Aprobar"
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onRechazar(registro)}
                            disabled={isUpdating}
                            className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                            title="Rechazar"
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                      {editingId === registro.id ? (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => saveEdit(registro)}
                            disabled={isUpdating}
                            className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                          >
                            <Save className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={cancelEdit}
                            className="h-8 w-8 text-slate-500 hover:text-slate-700"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => startEdit(registro)}
                          className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}