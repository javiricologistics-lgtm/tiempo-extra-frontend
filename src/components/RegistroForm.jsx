import React, { useState } from 'react';
import { Calendar, Clock, User, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function RegistroForm({ conductores, onSubmit, isLoading }) {
  const [fecha, setFecha] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [conductorEmail, setConductorEmail] = useState('');
  const [minutos, setMinutos] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!conductorEmail || !minutos || !fecha) {
      toast.error('Por favor, completa todos los campos');
      return;
    }

    const conductor = conductores.find(c => c.email === conductorEmail);
    
    await onSubmit({
      fecha,
      conductor_email: conductorEmail,
      conductor_nombre: conductor?.nombre || '',
      minutos: parseInt(minutos),
      estado: parseInt(minutos) === 0 ? 'disfrutado' : 'disponible',
      minutos_usados: 0
    });

    setMinutos('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <h2 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
        <Clock className="h-5 w-5 text-blue-500" />
        Registrar Minutos Extra
      </h2>

      <div className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="fecha" className="text-sm font-medium text-slate-600">
            Fecha
          </Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              id="fecha"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="pl-10 h-12 rounded-xl border-slate-200 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="conductor" className="text-sm font-medium text-slate-600">
            Conductor
          </Label>
          <Select value={conductorEmail} onValueChange={setConductorEmail}>
            <SelectTrigger className="h-12 rounded-xl border-slate-200">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-slate-400" />
                <SelectValue placeholder="Selecciona un conductor" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {conductores.map((conductor) => (
                <SelectItem key={conductor.id} value={conductor.email}>
                  {conductor.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="minutos" className="text-sm font-medium text-slate-600">
            Minutos Extra
          </Label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              id="minutos"
              type="number"
              min="0"
              value={minutos}
              onChange={(e) => setMinutos(e.target.value)}
              placeholder="0"
              className="pl-10 h-12 rounded-xl border-slate-200 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>

        <Button 
          type="submit" 
          disabled={isLoading}
          className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium shadow-lg shadow-blue-500/25 transition-all duration-200"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <Send className="h-4 w-4 mr-2" />
              Registrar Minutos
            </>
          )}
        </Button>
      </div>
    </form>
  );
}