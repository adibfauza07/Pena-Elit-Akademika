'use client';

import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';
import { MAJORS_DATA, UNIVERSITIES } from '@/data/mock-data';

interface TemplateFiltersProps {
  search: string;
  setSearch: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  major: string;
  setMajor: (v: string) => void;
  university: string;
  setUniversity: (v: string) => void;
}

export function TemplateFilters({
  search,
  setSearch,
  category,
  setCategory,
  major,
  setMajor,
  university,
  setUniversity,
}: TemplateFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari templat skripsi..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-white"
        />
      </div>

      {/* Filters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="bg-white">
            <SelectValue placeholder="Kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Kategori</SelectItem>
            <SelectItem value="Skripsi">Skripsi</SelectItem>
            <SelectItem value="Tesis">Tesis</SelectItem>
            <SelectItem value="Disertasi">Disertasi</SelectItem>
          </SelectContent>
        </Select>

        <Select value={major} onValueChange={setMajor}>
          <SelectTrigger className="bg-white">
            <SelectValue placeholder="Program Studi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Prodi</SelectItem>
            {MAJORS_DATA.map((m) => (
              <SelectItem key={m.name} value={m.name}>
                {m.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={university} onValueChange={setUniversity} className="col-span-2 sm:col-span-1">
          <SelectTrigger className="bg-white">
            <SelectValue placeholder="Universitas" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Universitas</SelectItem>
            {UNIVERSITIES.map((u) => (
              <SelectItem key={u} value={u}>
                {u}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}