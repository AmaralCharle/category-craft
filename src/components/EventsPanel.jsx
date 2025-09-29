import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Activity, Clock, Zap, Edit, Power, PowerOff } from 'lucide-react';

export const EventsPanel = ({ events }) => {
  const getEventIcon = (eventType) => {
    switch (eventType) {
      case 'CategoryCreated':
        return <Zap className="h-4 w-4 text-success" />;
      case 'CategoryUpdated':
        return <Edit className="h-4 w-4 text-primary" />;
      case 'CategoryActivated':
        return <Power className="h-4 w-4 text-success" />;
      case 'CategoryDeactivated':
        return <PowerOff className="h-4 w-4 text-warning" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const getEventColor = (eventType) => {
    switch (eventType) {
      case 'CategoryCreated':
        return 'success';
      case 'CategoryUpdated':
        return 'default';
      case 'CategoryActivated':
        return 'success';
      case 'CategoryDeactivated':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const getEventDescription = (event) => {
    switch (event.eventType) {
      case 'CategoryCreated':
        const createDetails = event.getDetails();
        return `Nova categoria criada: "${createDetails.name}"`;
      case 'CategoryUpdated':
        const updateDetails = event.getDetails();
        return `Categoria atualizada: ${updateDetails.changes.name.from} → ${updateDetails.changes.name.to}`;
      case 'CategoryActivated':
        return 'Categoria foi ativada';
      case 'CategoryDeactivated':
        return 'Categoria foi desativada';
      default:
        return 'Evento de domínio disparado';
    }
  };

  return (
    <Card className="shadow-medium h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Eventos de Domínio
        </CardTitle>
        <CardDescription>
          Histórico em tempo real dos eventos disparados pela entidade Category
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        {events.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Nenhum evento registrado ainda.</p>
            <p className="text-sm">Crie ou modifique categorias para ver os eventos!</p>
          </div>
        ) : (
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-4">
              {events.slice().reverse().map((event, index) => (
                <div key={`${event.categoryId}-${event.timestamp.getTime()}-${index}`} 
                     className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-gradient-card border">
                    <div className="mt-0.5">
                      {getEventIcon(event.eventType)}
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant={getEventColor(event.eventType)}>
                          {event.eventType}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {event.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      
                      <p className="text-sm">{getEventDescription(event)}</p>
                      
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div>ID: {event.categoryId.slice(0, 8)}...</div>
                        
                        {/* Show detailed event data */}
                        <details className="mt-2">
                          <summary className="cursor-pointer hover:text-foreground">
                            Ver detalhes do evento
                          </summary>
                          <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto">
                            {JSON.stringify(event.getDetails(), null, 2)}
                          </pre>
                        </details>
                      </div>
                    </div>
                  </div>
                  
                  {index < events.length - 1 && (
                    <Separator className="my-2" />
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
        
        {events.length > 0 && (
          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Total de eventos: {events.length}</span>
              <span>Atualizando em tempo real ⚡</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};