'use client'

import { useState } from 'react'
import { InventoryItem, ITEM_TYPES, ItemType } from '@/lib/types'
import { addInventoryItem, updateInventoryItem, deleteInventoryItem } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Plus, Pencil, Trash2, Minus, Package, Sword, Wrench, FileText, Ghost, Apple, Shield } from 'lucide-react'

interface InventorySectionProps {
  characterId: string
  inventory: InventoryItem[]
  onUpdate: () => void
}

const TYPE_ICONS: Record<ItemType, React.ReactNode> = {
  'Arma': <Sword className="w-4 h-4" />,
  'Ferramenta': <Wrench className="w-4 h-4" />,
  'Documento': <FileText className="w-4 h-4" />,
  'Item paranormal': <Ghost className="w-4 h-4" />,
  'Consumível': <Apple className="w-4 h-4" />,
  'Equipamento': <Shield className="w-4 h-4" />,
}

const TYPE_COLORS: Record<ItemType, string> = {
  'Arma': 'text-health',
  'Ferramenta': 'text-chart-4',
  'Documento': 'text-muted-foreground',
  'Item paranormal': 'text-sanity',
  'Consumível': 'text-chart-3',
  'Equipamento': 'text-chart-5',
}

export function InventorySection({ characterId, inventory, onUpdate }: InventorySectionProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: 1,
    type: 'Equipamento' as ItemType,
  })

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      quantity: 1,
      type: 'Equipamento',
    })
    setEditingItem(null)
  }

  const openAddDialog = () => {
    resetForm()
    setIsDialogOpen(true)
  }

  const openEditDialog = (item: InventoryItem) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      description: item.description,
      quantity: item.quantity,
      type: item.type,
    })
    setIsDialogOpen(true)
  }

  const handleSubmit = () => {
    if (!formData.name.trim()) return

    if (editingItem) {
      updateInventoryItem(characterId, editingItem.id, formData)
    } else {
      addInventoryItem(characterId, formData)
    }
    
    onUpdate()
    setIsDialogOpen(false)
    resetForm()
  }

  const handleDelete = () => {
    if (deleteId) {
      deleteInventoryItem(characterId, deleteId)
      onUpdate()
      setDeleteId(null)
    }
  }

  const handleQuantityChange = (itemId: string, delta: number) => {
    const item = inventory.find((i) => i.id === itemId)
    if (!item) return
    
    const newQuantity = Math.max(0, item.quantity + delta)
    if (newQuantity === 0) {
      setDeleteId(itemId)
    } else {
      updateInventoryItem(characterId, itemId, { quantity: newQuantity })
      onUpdate()
    }
  }

  return (
    <div>
      {inventory.length === 0 ? (
        <div className="text-center py-8">
          <Package className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground mb-4">Inventario vazio</p>
          <Button
            variant="outline"
            className="border-border hover:bg-secondary"
            onClick={openAddDialog}
          >
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Item
          </Button>
        </div>
      ) : (
        <>
          <div className="flex justify-end mb-4">
            <Button
              variant="outline"
              size="sm"
              className="border-border hover:bg-secondary"
              onClick={openAddDialog}
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Item
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inventory.map((item) => (
              <div
                key={item.id}
                className="bg-secondary/30 rounded-lg p-4 border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={TYPE_COLORS[item.type]}>
                        {TYPE_ICONS[item.type]}
                      </span>
                      <h4 className="font-bold text-foreground truncate">{item.name}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{item.type}</p>
                    {item.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 hover:bg-secondary"
                        onClick={() => handleQuantityChange(item.id, -1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 text-center font-bold text-foreground">
                        {item.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 hover:bg-secondary"
                        onClick={() => handleQuantityChange(item.id, 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 hover:bg-secondary"
                        onClick={() => openEditDialog(item)}
                      >
                        <Pencil className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 hover:bg-destructive/20 text-destructive"
                        onClick={() => setDeleteId(item.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground">
              {editingItem ? 'Editar Item' : 'Adicionar Item'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Nome do Item</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Nome do item"
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Tipo</Label>
              <Select
                value={formData.type}
                onValueChange={(value: ItemType) => setFormData((prev) => ({ ...prev, type: value }))}
              >
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {ITEM_TYPES.map((type) => (
                    <SelectItem key={type} value={type} className="text-foreground">
                      <div className="flex items-center gap-2">
                        <span className={TYPE_COLORS[type]}>{TYPE_ICONS[type]}</span>
                        {type}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Quantidade</Label>
              <Input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData((prev) => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
                min={1}
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Descricao</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Descricao do item"
                className="bg-input border-border text-foreground min-h-24"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              className="border-border hover:bg-secondary"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-primary hover:bg-primary/80 text-primary-foreground"
              disabled={!formData.name.trim()}
            >
              {editingItem ? 'Salvar' : 'Adicionar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">Remover Item</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Tem certeza que deseja remover este item do inventario?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-border hover:bg-secondary">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/80 text-destructive-foreground"
            >
              Remover
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
