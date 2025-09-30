import React, { useEffect, useState } from 'react';
import { Category } from '@/domain/category';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Plus, Edit2, Power, PowerOff, Download, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const CategoryManager = ({ onEventsUpdate }) => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [allEvents, setAllEvents] = useState([]);
  const { toast } = useToast();
  const ENABLE_TOASTS = false;
  const safeToast = (options) => {
    // agenda para o próximo tick para evitar interferir no ciclo de commit do React
    if (!ENABLE_TOASTS) return;
    setTimeout(() => {
      try {
        toast(options);
      } catch (_) {
        // ignora erros de UI de toast
      }
    }, 0);
  };

  const updateEvents = (newEvents) => {
    setAllEvents((previousEvents) => [...previousEvents, ...newEvents]);
  };

  useEffect(() => {
    onEventsUpdate(allEvents);
  }, [allEvents, onEventsUpdate]);

  const handleCreateCategory = () => {
    if (!formData.name.trim()) {
      safeToast({
        title: "Erro de Validação",
        description: "Nome da categoria é obrigatório.",
        variant: "destructive",
      });
      return;
    }

    try {
      const category = new Category(formData.name, formData.description);
      setCategories(prev => [...prev, category]);
      updateEvents([...category.getEvents()]);
      
      setFormData({ name: '', description: '' });
      safeToast({
        title: "Categoria Criada!",
        description: `Categoria "${category.name}" foi criada com sucesso.`,
        variant: "default",
      });
    } catch (error) {
      safeToast({
        title: "Erro",
        description: error.message || "Erro desconhecido",
        variant: "destructive",
      });
    }
  };

  const handleUpdateCategory = () => {
    if (!selectedCategory || !formData.name.trim()) {
      safeToast({
        title: "Erro de Validação",
        description: "Nome da categoria é obrigatório.",
        variant: "destructive",
      });
      return;
    }

    try {
      selectedCategory.update(formData.name, formData.description);
      updateEvents([...selectedCategory.getEvents()]);
      
      setCategories(prev => prev.map(cat => 
        cat.id === selectedCategory.id ? selectedCategory : cat
      ));
      
      setIsEditing(false);
      setSelectedCategory(null);
      setFormData({ name: '', description: '' });
      
      safeToast({
        title: "Categoria Atualizada!",
        description: `Categoria foi atualizada com sucesso.`,
        variant: "default",
      });
    } catch (error) {
      safeToast({
        title: "Erro",
        description: error.message || "Erro desconhecido",
        variant: "destructive",
      });
    }
  };

  const handleToggleActive = (category) => {
    if (category.isActive) {
      category.deactivate();
    } else {
      category.activate();
    }
    
    updateEvents([...category.getEvents()]);
    setCategories(prev => [...prev]);
    
    safeToast({
      title: category.isActive ? "Categoria Ativada" : "Categoria Desativada",
      description: `Categoria "${category.name}" foi ${category.isActive ? 'ativada' : 'desativada'}.`,
      variant: "default",
    });
  };

  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setFormData({ name: category.name, description: category.description || '' });
    setIsEditing(true);
  };

  const handleExportJSON = () => {
    const data = categories.map(cat => cat.toDict());
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'categories.json';
    a.click();
    URL.revokeObjectURL(url);
    
    safeToast({
      title: "Exportação Concluída",
      description: "Dados das categorias exportados para JSON.",
      variant: "default",
    });
  };

  const handleImportJSON = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result);
        const importedCategories = data.map((item) => Category.fromDict(item));
        setCategories(prev => [...prev, ...importedCategories]);
        
        safeToast({
          title: "Importação Concluída",
          description: `${importedCategories.length} categorias importadas com sucesso.`,
          variant: "default",
        });
      } catch (error) {
        safeToast({
          title: "Erro na Importação",
          description: "Arquivo JSON inválido.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Form Section */}
      <Card className="shadow-medium">
        <div className="flex flex-col gap-1.5 p-6">
          <CardTitle className="flex items-center gap-2">
            {isEditing ? <Edit2 className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
            {isEditing ? 'Editar Categoria' : 'Nova Categoria'}
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {isEditing 
              ? 'Modifique os dados da categoria selecionada' 
              : 'Crie uma nova categoria para demonstrar os eventos de domínio'
            }
          </p>
        </div>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Digite o nome da categoria..."
              className="transition-smooth"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Descrição opcional da categoria..."
              className="transition-smooth"
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              onClick={isEditing ? handleUpdateCategory : handleCreateCategory}
              variant="academic"
              className="flex-1"
            >
              {isEditing ? 'Atualizar Categoria' : 'Criar Categoria'}
            </Button>
            
            {isEditing && (
              <Button
                onClick={() => {
                  setIsEditing(false);
                  setSelectedCategory(null);
                  setFormData({ name: '', description: '' });
                }}
                variant="outline"
              >
                Cancelar
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Categories List */}
      <Card className="shadow-medium">
        <div className="flex items-center justify-between p-6">
            <div>
              <CardTitle>Categorias Criadas</CardTitle>
              <p className="text-sm text-muted-foreground">
                {categories.length} categoria{categories.length !== 1 ? 's' : ''} no sistema
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={handleExportJSON}
                variant="outline"
                size="sm"
                disabled={categories.length === 0}
              >
                <Download className="h-4 w-4" />
                Exportar
              </Button>
              
              <div className="relative">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportJSON}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4" />
                  Importar
                </Button>
              </div>
            </div>
          </div>
        
        <CardContent>
          {categories.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Plus className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhuma categoria criada ainda.</p>
              <p className="text-sm">Crie sua primeira categoria acima!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {categories.map((category) => (
                <div key={category.id} className="p-4 border rounded-lg bg-gradient-card">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{category.name}</h3>
                        <Badge variant={category.isActive ? "default" : "secondary"}>
                          {category.isActive ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </div>
                      {category.description && (
                        <p className="text-muted-foreground text-sm">{category.description}</p>
                      )}
                      <div className="text-xs text-muted-foreground">
                        <span>ID: {category.id.slice(0, 8)}...</span>
                        <Separator orientation="vertical" className="mx-2 h-3" />
                        <span>Criado: {category.createdAt.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        onClick={() => handleEditCategory(category)}
                        variant="ghost"
                        size="sm"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        onClick={() => handleToggleActive(category)}
                        variant={category.isActive ? "warning" : "success"}
                        size="sm"
                      >
                        {category.isActive ? 
                          <PowerOff className="h-4 w-4" /> : 
                          <Power className="h-4 w-4" />
                        }
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};