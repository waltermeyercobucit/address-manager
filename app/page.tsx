'use client';

import { useState, useEffect } from 'react';
import { getNames } from 'country-list';

interface Address {
  name: string;
  surname: string;
  street: string;
  postalCode: string;
  city: string;
  country: string;
  info: string;
}

export default function Home() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [form, setForm] = useState<Address>({
    name: '',
    surname: '',
    street: '',
    postalCode: '',
    city: '',
    country: 'DE',
    info: '',
  });
  const countries = getNames();

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    const res = await fetch('/api/addresses');
    const data = await res.json();
    setAddresses(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/addresses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({
      name: '',
      surname: '',
      street: '',
      postalCode: '',
      city: '',
      country: 'DE',
      info: '',
    });
    fetchAddresses();
  };

  const handleDownload = () => {
    window.open('/api/addresses/download', '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Adressverwaltung</h1>

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Nachname"
              value={form.surname}
              onChange={(e) => setForm({ ...form, surname: e.target.value })}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Straße mit Hausnummer"
              value={form.street}
              onChange={(e) => setForm({ ...form, street: e.target.value })}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Postleitzahl"
              value={form.postalCode}
              onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Ort"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="border p-2 rounded"
              required
            />
            <select
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="border p-2 rounded"
            >
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
          <textarea
            placeholder="Info"
            value={form.info}
            onChange={(e) => setForm({ ...form, info: e.target.value })}
            className="border p-2 rounded w-full mt-4"
            rows={4}
          />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded mt-4 hover:bg-blue-600">
            Adresse hinzufügen
          </button>
        </form>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-4">Adressliste</h2>
          {addresses.length === 0 ? (
            <p>Keine Adressen vorhanden.</p>
          ) : (
            <ul className="space-y-4">
              {addresses.map((addr, index) => (
                <li key={index} className="border p-4 rounded">
                  <p><strong>Name:</strong> {addr.name} {addr.surname}</p>
                  <p><strong>Adresse:</strong> {addr.street}, {addr.postalCode} {addr.city}, {addr.country}</p>
                  <p><strong>Info:</strong> {addr.info}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button onClick={handleDownload} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          Excel herunterladen
        </button>
      </div>
    </div>
  );
}

