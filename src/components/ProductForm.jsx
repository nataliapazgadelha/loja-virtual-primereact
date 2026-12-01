import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';

export default function ProductForm({ onAddProduct }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !price) return;

    const newProduct = {
      id: Date.now(),
      title: title.trim(),
      price: parseFloat(price),
      category: category.trim() || 'Geral',
      description: description.trim() || 'Produto adicionado manualmente.',
      image: image.trim() || 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg'
    };

    onAddProduct(newProduct);

    // Limpa os campos após adicionar
    setTitle('');
    setPrice('');
    setCategory('');
    setDescription('');
    setImage('');
  };

  return (
    <Card title="Adicionar Novo Produto" className="mb-4 shadow-1">
      <form onSubmit={handleSubmit} className="grid formgrid p-fluid">
        <div className="field col-12 md:col-4">
          <label htmlFor="title" className="font-medium">Nome do Produto *</label>
          <InputText
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Teclado Mecânico"
            required
          />
        </div>

        <div className="field col-12 md:col-2">
          <label htmlFor="price" className="font-medium">Preço (R$) *</label>
          <InputText
            id="price"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="199.90"
            required
          />
        </div>

        <div className="field col-12 md:col-3">
          <label htmlFor="category" className="font-medium">Categoria</label>
          <InputText
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Ex: eletrônicos"
          />
        </div>

        <div className="field col-12 md:col-3">
          <label htmlFor="image" className="font-medium">URL da Imagem</label>
          <InputText
            id="image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://..."
          />
        </div>

        <div className="field col-12 md:col-9">
          <label htmlFor="description" className="font-medium">Descrição</label>
          <InputText
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Breve descrição do produto"
          />
        </div>

        <div className="field col-12 md:col-3 flex align-items-end">
          <Button type="submit" label="Adicionar Produto" icon="pi pi-plus" />
        </div>
      </form>
    </Card>
  );
}