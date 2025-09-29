import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { BookOpen, Code2, Zap, Settings, Building2 } from 'lucide-react';

export const ConceptsGuide = () => {
  return (
    <Card className="shadow-strong">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Resumo da Prova P1 - Parte 2
        </CardTitle>
        <CardDescription>
          Conceitos fundamentais demonstrados nesta aplicação educacional
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="dataclass" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dataclass">Dataclasses</TabsTrigger>
            <TabsTrigger value="staticmethod">@staticmethod</TabsTrigger>
            <TabsTrigger value="events">Eventos</TabsTrigger>
            <TabsTrigger value="decorators">Decoradores</TabsTrigger>
            <TabsTrigger value="ddd">DDD</TabsTrigger>
          </TabsList>
          
          <TabsContent value="dataclass" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Dataclasses</h3>
                <Badge variant="academic">Python Feature</Badge>
              </div>
              
              <div className="space-y-3 text-sm">
                <p>
                  <strong>Dataclasses</strong> são uma funcionalidade do Python (desde a versão 3.7) que simplifica a criação de classes que são principalmente usadas para armazenar dados.
                </p>
                
                <Separator />
                
                <div>
                  <h4 className="font-medium mb-2">Características Principais:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li><strong>@dataclass decorator:</strong> Automatiza a geração de métodos especiais</li>
                    <li><strong>__init__ automático:</strong> Construtor gerado automaticamente</li>
                    <li><strong>__repr__ e __eq__:</strong> Representação e comparação automáticas</li>
                    <li><strong>Type hints:</strong> Suporte nativo para anotações de tipo</li>
                    <li><strong>__post_init__:</strong> Método para validações após inicialização</li>
                  </ul>
                </div>
                
                <div className="bg-muted p-3 rounded-lg">
                  <p className="font-medium mb-1">Implementação na nossa Category:</p>
                  <p className="text-xs text-muted-foreground">
                    Nossa classe Category simula um dataclass JavaScript, com validação automática no construtor e métodos de serialização.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="staticmethod" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">@staticmethod</h3>
                <Badge variant="academic">Method Decorator</Badge>
              </div>
              
              <div className="space-y-3 text-sm">
                <p>
                  <strong>@staticmethod</strong> é um decorador que define um método que não precisa acessar a instância (self) nem a classe (cls).
                </p>
                
                <Separator />
                
                <div>
                  <h4 className="font-medium mb-2">Quando Usar:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li><strong>Funções utilitárias:</strong> Relacionadas à classe mas independentes</li>
                    <li><strong>Factory methods:</strong> Para criar instâncias de formas alternativas</li>
                    <li><strong>Validações:</strong> Métodos de validação que não dependem do estado</li>
                    <li><strong>Conversões:</strong> Métodos de serialização/deserialização</li>
                  </ul>
                </div>
                
                <div className="bg-muted p-3 rounded-lg">
                  <p className="font-medium mb-1">Implementação na nossa Category:</p>
                  <p className="text-xs text-muted-foreground">
                    O método <code>fromDict()</code> é estático porque cria uma nova instância sem depender de uma instância existente.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="events" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Eventos de Domínio</h3>
                <Badge variant="success">DDD Pattern</Badge>
              </div>
              
              <div className="space-y-3 text-sm">
                <p>
                  <strong>Eventos de Domínio</strong> são objetos que representam algo importante que aconteceu no domínio da aplicação.
                </p>
                
                <Separator />
                
                <div>
                  <h4 className="font-medium mb-2">Características:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li><strong>Imutáveis:</strong> Uma vez criados, não podem ser alterados</li>
                    <li><strong>Nomeados no passado:</strong> CategoryCreated, CategoryUpdated</li>
                    <li><strong>Ricos em informação:</strong> Contêm todos os dados relevantes</li>
                    <li><strong>Timestamp:</strong> Sempre incluem quando o evento ocorreu</li>
                    <li><strong>Rastreáveis:</strong> Permitem auditoria completa</li>
                  </ul>
                </div>
                
                <div className="bg-muted p-3 rounded-lg">
                  <p className="font-medium mb-1">Eventos na nossa aplicação:</p>
                  <p className="text-xs text-muted-foreground">
                    CategoryCreated, CategoryUpdated, CategoryActivated, CategoryDeactivated - todos rastreados em tempo real!
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="decorators" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Decoradores</h3>
                <Badge variant="academic">Python Feature</Badge>
              </div>
              
              <div className="space-y-3 text-sm">
                <p>
                  <strong>Decoradores</strong> são uma forma elegante de modificar ou estender o comportamento de funções, métodos ou classes.
                </p>
                
                <Separator />
                
                <div>
                  <h4 className="font-medium mb-2">Tipos Principais:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li><strong>@property:</strong> Transforma métodos em atributos</li>
                    <li><strong>@staticmethod:</strong> Métodos que não acessam self ou cls</li>
                    <li><strong>@classmethod:</strong> Métodos que recebem a classe como primeiro parâmetro</li>
                    <li><strong>@dataclass:</strong> Automatiza criação de classes de dados</li>
                    <li><strong>Custom decorators:</strong> Decoradores personalizados para logging, cache, etc.</li>
                  </ul>
                </div>
                
                <div className="bg-muted p-3 rounded-lg">
                  <p className="font-medium mb-1">Padrão Decorator:</p>
                  <p className="text-xs text-muted-foreground">
                    Usado extensivamente em frameworks como Flask (@app.route) e Django (@login_required).
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="ddd" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Domain-Driven Design (DDD)</h3>
                <Badge variant="success">Architecture Pattern</Badge>
              </div>
              
              <div className="space-y-3 text-sm">
                <p>
                  <strong>DDD</strong> é uma abordagem de design de software que se concentra no domínio central e na lógica de domínio.
                </p>
                
                <Separator />
                
                <div>
                  <h4 className="font-medium mb-2">Conceitos Fundamentais:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li><strong>Entidades:</strong> Objetos com identidade única (como nossa Category)</li>
                    <li><strong>Value Objects:</strong> Objetos imutáveis definidos por seus valores</li>
                    <li><strong>Agregados:</strong> Grupos de entidades tratadas como uma unidade</li>
                    <li><strong>Eventos de Domínio:</strong> Notificações de mudanças importantes</li>
                    <li><strong>Repositórios:</strong> Abstração para acesso a dados</li>
                    <li><strong>Serviços de Domínio:</strong> Lógica que não pertence a uma entidade específica</li>
                  </ul>
                </div>
                
                <div className="bg-muted p-3 rounded-lg">
                  <p className="font-medium mb-1">Benefícios do DDD:</p>
                  <p className="text-xs text-muted-foreground">
                    Código mais expressivo, manutenível e alinhado com o negócio. Facilita comunicação entre desenvolvedores e especialistas de domínio.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};