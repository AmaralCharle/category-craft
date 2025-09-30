import React, { useState } from 'react';
import { CategoryManager } from '@/components/CategoryManager';
import { EventsPanel } from '@/components/EventsPanel';
import { ConceptsGuide } from '@/components/ConceptsGuide';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Settings, Activity } from 'lucide-react';

const Index = () => {
  const [allEvents, setAllEvents] = useState([]);

  const handleEventsUpdate = (events) => {
    setAllEvents(events);
  };

  return (
    <div className="min-h-screen bg-gradient-academic">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground shadow-strong">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight">
              DDD Educational Platform
            </h1>
            <p className="text-lg opacity-90">
              Demonstração interativa de Domain-Driven Design com JavaScript
            </p>
            <div className="flex justify-center gap-2">
              <Badge variant="secondary">React + JavaScript</Badge>
              <Badge variant="secondary">Domain Events</Badge>
              <Badge variant="secondary">P1 - Parte 2</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="practice" className="w-full">
          <TabsList className="w-full mb-12 max-w-2xl mx-auto flex flex-wrap justify-center gap-3 h-auto">
            <TabsTrigger value="practice" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Prática DDD
            </TabsTrigger>
            <TabsTrigger value="events" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Eventos ({allEvents.length})
            </TabsTrigger>
            <TabsTrigger value="theory" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Conceitos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="practice">
            <div className="space-y-8">
              <div className="text-center mb-10">
                <h2 className="text-2xl font-semibold mb-3">Gestão de Categorias</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Interaja com a entidade Category e observe os eventos de domínio sendo disparados
                </p>
              </div>
              
              <CategoryManager onEventsUpdate={handleEventsUpdate} />
            </div>
          </TabsContent>

          <TabsContent value="events">
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold mb-2">Monitoramento de Eventos</h2>
                <p className="text-muted-foreground">
                  Todos os eventos de domínio capturados em tempo real
                </p>
              </div>
              
              <EventsPanel events={allEvents} />
            </div>
          </TabsContent>

          <TabsContent value="theory">
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold mb-2">Fundamentos Teóricos</h2>
                <p className="text-muted-foreground">
                  Resumo completo dos conceitos da Prova P1 - Parte 2
                </p>
              </div>
              
              <ConceptsGuide />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p className="mb-2">Aplicação Educacional - Domain-Driven Design</p>
            <p className="text-sm">
              Demonstrando conceitos de DDD, Eventos de Domínio e boas práticas de desenvolvimento
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;