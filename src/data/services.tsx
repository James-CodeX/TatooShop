import React from 'react';
import { Layers, Edit, FileSymlink, RefreshCcw, CircleDot, Brush } from 'lucide-react';

interface Service {
  id: string;
  title: string;
  description: string;
  startingPrice: number;
  icon: JSX.Element;
}

export const services: Service[] = [
  {
    id: 'custom',
    title: 'Custom Tattoo Design',
    description: 'Fully personalized tattoo designs created specifically for you, based on your ideas and vision.',
    startingPrice: 150,
    icon: <Edit size={24} />,
  },
  {
    id: 'blackwork',
    title: 'Blackwork & Linework',
    description: 'Bold, crisp black ink tattoos including geometric patterns, mandalas, and intricate designs.',
    startingPrice: 120,
    icon: <CircleDot size={24} />,
  },
  {
    id: 'realism',
    title: 'Realism & Portraits',
    description: 'Highly detailed realistic tattoos and portrait work capturing photographic-like quality.',
    startingPrice: 200,
    icon: <Brush size={24} />,
  },
  {
    id: 'coverup',
    title: 'Cover-Up Tattoos',
    description: 'Transform existing tattoos into new designs that completely conceal the original work.',
    startingPrice: 250,
    icon: <RefreshCcw size={24} />,
  },
  {
    id: 'flash',
    title: 'Flash Tattoos',
    description: 'Choose from our collection of pre-designed tattoo artwork ready for immediate application.',
    startingPrice: 80,
    icon: <FileSymlink size={24} />,
  },
  {
    id: 'sleeve',
    title: 'Large Scale & Sleeves',
    description: 'Comprehensive designs for full sleeves, back pieces, and other large-scale tattoo projects.',
    startingPrice: 500,
    icon: <Layers size={24} />,
  },
];