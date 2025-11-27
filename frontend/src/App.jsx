import React, {useEffect, useState} from 'react';
import { fetchGraphQL } from './graphql';

export default function App(){
  const [vaccines, setVaccines] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const load = async () => {
    const q = `query { vaccines { id name description createdAt } }`;
    const res = await fetchGraphQL(q);
    setVaccines(res.data.vaccines || []);
  };

  useEffect(()=>{ load() }, []);

  const handleAdd = async () => {
    if(!name||!description) return alert('Completa campos');
    const m = `mutation($input: VaccineInput!){ createVaccine(input: $input){ id name description } }`;
    const variables = { input: { name, description } };
    await fetchGraphQL(m, variables);
    setName(''); setDescription('');
    load();
  };

  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>My Vaccine App</h1>
      <div style={{marginBottom:20}}>
        <input placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Descripcion" value={description} onChange={e=>setDescription(e.target.value)} style={{marginLeft:10}} />
        <button onClick={handleAdd} style={{marginLeft:10}}>Agregar</button>
      </div>
      <ul>
        {vaccines.map(v=>(
          <li key={v.id}><strong>{v.name}</strong> - {v.description}</li>
        ))}
      </ul>
    </div>
  )
}
