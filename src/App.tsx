/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
// @ts-ignore
import html2pdf from 'html2pdf.js';
import { 
  ShoppingCart, 
  User, 
  Home, 
  Info, 
  CreditCard, 
  Search, 
  Menu, 
  X, 
  Cpu, 
  Dna, 
  Layers, 
  Box, 
  ShieldCheck, 
  PhoneCall, 
  Lock,
  Star,
  ChevronRight,
  LogOut,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Plus,
  MoreVertical,
  Upload,
  Printer,
  Download,
  FileText,
  Package,
  Mail,
  Phone,
  Battery,
  Cable,
  Monitor,
  Layout,
  Zap,
  CircuitBoard,
  Globe,
  Factory,
  MoreHorizontal,
  RotateCcw,
  Combine,
  Terminal,
  ToggleLeft,
  Radio,
  Activity,
  Bot,
  Wrench,
  Shield,
  Users,
  UserPlus,
  ExternalLink,
  Smartphone,
  Bell,
} from 'lucide-react';

// Assets (Paths from previous generation)
const IMAGES = {
  logo: "/src/assets/images/new_techbridge_logo_1777533106434.png",
  product3D: "/src/assets/images/product_3d_printer_1777532561091.png",
  productESP32: "/src/assets/images/product_esp32_1777532577211.png",
  productLCD: "/src/assets/images/product_lcd_display_1777532594432.png",
  productArduino: "/src/assets/images/product_arduino_uno_1777532620880.png"
};

const INITIAL_CATEGORIES = [
  { name: 'All products', icon: <Layout className="w-4 h-4" /> },
  { name: 'Batteries', icon: <Battery className="w-4 h-4" /> },
  { name: 'Cables & Connectors', icon: <Cable className="w-4 h-4" /> },
  { name: 'Cnc Router & Laser Engraver', icon: <Zap className="w-4 h-4" /> },
  { name: 'Development Board', icon: <Cpu className="w-4 h-4" /> },
  { name: 'Devices Modules', icon: <Box className="w-4 h-4" /> },
  { name: 'Display & Camera', icon: <Monitor className="w-4 h-4" /> },
  { name: 'General Electronics', icon: <CircuitBoard className="w-4 h-4" /> },
  { name: 'Gsm Gprs Gps', icon: <Globe className="w-4 h-4" /> },
  { name: 'IC/Integrated Circuit', icon: <Cpu className="w-4 h-4" /> },
  { name: 'Industrial Electronics', icon: <Factory className="w-4 h-4" /> },
  { name: 'Microcontrollers', icon: <Layers className="w-4 h-4" /> },
  { name: 'Miscellaneous', icon: <MoreHorizontal className="w-4 h-4" /> },
  { name: 'Motors', icon: <RotateCcw className="w-4 h-4" /> },
  { name: 'Passive Components', icon: <Combine className="w-4 h-4" /> },
  { name: 'Power Electronics', icon: <Zap className="w-4 h-4" /> },
  { name: 'Programmers Devices', icon: <Terminal className="w-4 h-4" /> },
  { name: 'Relay & Switches', icon: <ToggleLeft className="w-4 h-4" /> },
  { name: 'Remote Communications', icon: <Radio className="w-4 h-4" /> },
  { name: 'Resistors', icon: <Activity className="w-4 h-4" /> },
  { name: 'Robotics', icon: <Bot className="w-4 h-4" /> },
  { name: 'Sensor', icon: <Dna className="w-4 h-4" /> },
  { name: 'Shields Expansion Board', icon: <Shield className="w-4 h-4" /> },
  { name: 'Tools & Kits', icon: <Wrench className="w-4 h-4" /> },
  { name: 'Transistors', icon: <Activity className="w-4 h-4" /> },
];

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Industrial 3D Printer Pro',
    category: 'Industrial Electronics',
    brand: 'Creality',
    price: 45000,
    rating: 5,
    inStock: true,
    specs: {
      Dimensions: '500 x 500 x 650 mm',
      Weight: '12.5 kg',
      Power: '350W ATX',
      Nozzle: '0.4 mm Brass'
    },
    image: IMAGES.product3D,
    images: [IMAGES.product3D]
  },
  {
    id: 2,
    name: 'ESP32 Case & Dev Module',
    category: 'Microcontrollers',
    brand: 'Espressif',
    price: 850,
    rating: 4,
    inStock: true,
    specs: {
      Dimensions: '48 x 28 mm',
      Weight: '8.2 g',
      Power: '3.3V - 5V DC',
      Core: 'Dual-core 240MHz'
    },
    image: IMAGES.productESP32,
    images: [IMAGES.productESP32]
  },
  {
    id: 3,
    name: '16x2 I2C LCD Display',
    category: 'Sensor',
    brand: 'Generic',
    price: 450,
    rating: 4,
    inStock: false,
    specs: {
      Dimensions: '80 x 36 x 12 mm',
      Weight: '35 g',
      Power: '5V DC',
      Interface: 'I2C Serial'
    },
    image: IMAGES.productLCD,
    images: [IMAGES.productLCD]
  },
  {
    id: 4,
    name: 'Arduino Uno R3 Original',
    category: 'Development Board',
    brand: 'Arduino',
    price: 1200,
    rating: 5,
    inStock: true,
    specs: {
      Dimensions: '68.6 x 53.4 mm',
      Weight: '25 g',
      Power: '7V - 12V DC',
      Chip: 'ATmega328P'
    },
    image: IMAGES.productArduino,
    images: [IMAGES.productArduino]
  },
  {
    id: 5,
    name: 'Digital Temperature Sensor',
    category: 'Sensor',
    brand: 'SparkFun',
    price: 150,
    rating: 3,
    inStock: true,
    specs: {
      Dimensions: '20 x 10 mm',
      Weight: '2 g',
      Power: '3V - 5.5V',
      Accuracy: '±0.5°C'
    },
    image: 'https://picsum.photos/seed/sensor/400/400',
    images: ['https://picsum.photos/seed/sensor/400/400']
  },
  {
    id: 6,
    name: 'Servo Motor SG90',
    category: 'Motors',
    brand: 'TowerPro',
    price: 220,
    rating: 4,
    inStock: true,
    specs: {
      Dimensions: '22.2 x 11.8 x 22.7 mm',
      Weight: '9 g',
      Power: '4.8V - 6V',
      Torque: '1.8 kg-cm'
    },
    image: 'https://picsum.photos/seed/servo/400/400',
    images: ['https://picsum.photos/seed/servo/400/400']
  },
  {
    id: 7,
    name: 'Li-Po Battery 11.1V 2200mAh',
    category: 'Batteries',
    brand: 'Orange',
    price: 1850,
    rating: 5,
    inStock: true,
    specs: {
      Capacity: '2200 mAh',
      Voltage: '11.1V (3S)',
      Discharge: '30C',
      Weight: '180 g'
    },
    image: 'https://picsum.photos/seed/battery1/400/400',
    images: ['https://picsum.photos/seed/battery1/400/400']
  },
  {
    id: 8,
    name: 'Jumper Wire Set M-M 65pcs',
    category: 'Cables & Connectors',
    brand: 'Generic',
    price: 150,
    rating: 4,
    inStock: true,
    specs: {
      Length: 'Various',
      Type: 'Male to Male',
      Quantity: '65 pcs',
      Material: 'Copper'
    },
    image: 'https://picsum.photos/seed/cables/400/400',
    images: ['https://picsum.photos/seed/cables/400/400']
  },
  {
    id: 9,
    name: 'CNC 3018 Desktop Router',
    category: 'Cnc Router & Laser Engraver',
    brand: 'Genmitsu',
    price: 28500,
    rating: 5,
    inStock: true,
    specs: {
      WorkingArea: '300 x 180 x 45 mm',
      Software: 'GRBL Control',
      Interface: 'USB',
      Spindle: '775 Motor'
    },
    image: 'https://picsum.photos/seed/cnc/400/400',
    images: ['https://picsum.photos/seed/cnc/400/400']
  },
  {
    id: 10,
    name: 'Step-Down Buck Converter LM2596',
    category: 'Power Electronics',
    brand: 'Generic',
    price: 120,
    rating: 4,
    inStock: true,
    specs: {
      Input: '4V - 35V DC',
      Output: '1.25V - 30V DC',
      Current: '3A Max',
      Efficiency: '92%'
    },
    image: 'https://picsum.photos/seed/buck/400/400',
    images: ['https://picsum.photos/seed/buck/400/400']
  },
  {
    id: 11,
    name: 'SIM800L GSM GPRS Module',
    category: 'Gsm Gprs Gps',
    brand: 'SIMCom',
    price: 650,
    rating: 4,
    inStock: true,
    specs: {
      Voltage: '3.7V - 4.2V',
      Support: 'Quad-band',
      Interface: 'UART',
      Size: '25 x 23 mm'
    },
    image: 'https://picsum.photos/seed/gsm/400/400',
    images: ['https://picsum.photos/seed/gsm/400/400']
  },
  {
    id: 12,
    name: 'NEO-6M GPS Module with Antenna',
    category: 'Gsm Gprs Gps',
    brand: 'u-blox',
    price: 850,
    rating: 5,
    inStock: true,
    specs: {
      Interface: 'UART',
      UpdateRate: '5 Hz',
      Voltage: '3.3V - 5V',
      Accuracy: '2.5m CEP'
    },
    image: 'https://picsum.photos/seed/gps/400/400',
    images: ['https://picsum.photos/seed/gps/400/400']
  },
  {
    id: 13,
    name: '555 Precision Timer IC',
    category: 'IC/Integrated Circuit',
    brand: 'TI',
    price: 25,
    rating: 5,
    inStock: true,
    specs: {
      Package: 'DIP-8',
      Type: 'Timer',
      Voltage: '4.5V - 16V',
      Current: '200mA'
    },
    image: 'https://picsum.photos/seed/ic555/400/400',
    images: ['https://picsum.photos/seed/ic555/400/400']
  },
  {
    id: 14,
    name: '2-Channel Relay Module 5V',
    category: 'Relay & Switches',
    brand: 'Generic',
    price: 180,
    rating: 4,
    inStock: true,
    specs: {
      Voltage: '5V DC',
      Load: '10A 250VAC',
      Channels: '2',
      Isolation: 'Opto-coupled'
    },
    image: 'https://picsum.photos/seed/relay/400/400',
    images: ['https://picsum.photos/seed/relay/400/400']
  },
  {
    id: 15,
    name: 'HC-05 Bluetooth Module',
    category: 'Remote Communications',
    brand: 'Generic',
    price: 350,
    rating: 4,
    inStock: true,
    specs: {
      Protocol: 'Bluetooth 2.0',
      Mode: 'Master/Slave',
      Voltage: '3.3V - 6V',
      Range: '10 Meters'
    },
    image: 'https://picsum.photos/seed/bluetooth/400/400',
    images: ['https://picsum.photos/seed/bluetooth/400/400']
  },
  {
    id: 16,
    name: '1/4W Resistor Kit 600pcs',
    category: 'Resistors',
    brand: 'Generic',
    price: 450,
    rating: 5,
    inStock: true,
    specs: {
      Range: '10Ω - 1MΩ',
      Tolerance: '±1%',
      Power: '0.25W',
      Quantity: '30 Values'
    },
    image: 'https://picsum.photos/seed/resistor/400/400',
    images: ['https://picsum.photos/seed/resistor/400/400']
  },
  {
    id: 17,
    name: '4WD Robot Car Chassis Kit',
    category: 'Robotics',
    brand: 'Generic',
    price: 1250,
    rating: 4,
    inStock: true,
    specs: {
      Motors: '4 x Gear Motors',
      Frame: 'Acrylic',
      Wheels: '4 x 65mm',
      Batteries: '4x AA Case'
    },
    image: 'https://picsum.photos/seed/robot/400/400',
    images: ['https://picsum.photos/seed/robot/400/400']
  },
  {
    id: 18,
    name: 'Arduino Sensor Shield V5.0',
    category: 'Shields Expansion Board',
    brand: 'Generic',
    price: 250,
    rating: 4,
    inStock: true,
    specs: {
      Compatibility: 'Uno, Mega',
      Interface: 'I2C, UART',
      Voltage: '5V',
      Ports: 'Analog/Digital'
    },
    image: 'https://picsum.photos/seed/shield/400/400',
    images: ['https://picsum.photos/seed/shield/400/400']
  },
  {
    id: 19,
    name: 'Soldering Iron Kit 60W',
    category: 'Tools & Kits',
    brand: 'Mustool',
    price: 1450,
    rating: 5,
    inStock: true,
    specs: {
      Power: '60W',
      TempRange: '200°C - 450°C',
      Includes: 'Solder, Tips, Stand',
      Voltage: '220V AC'
    },
    image: 'https://picsum.photos/seed/tools/400/400',
    images: ['https://picsum.photos/seed/tools/400/400']
  },
  {
    id: 20,
    name: '2N2222 NPN Transistor (Pack of 10)',
    category: 'Transistors',
    brand: 'Fairchild',
    price: 50,
    rating: 5,
    inStock: true,
    specs: {
      Type: 'NPN',
      Current: '800mA',
      Voltage: '30V',
      Package: 'TO-92'
    },
    image: 'https://picsum.photos/seed/transistor/400/400',
    images: ['https://picsum.photos/seed/transistor/400/400']
  },
  {
    id: 21,
    name: 'USB to TTL Serial Converter CP2102',
    category: 'Devices Modules',
    brand: 'Silicon Labs',
    price: 320,
    rating: 5,
    inStock: true,
    specs: {
      Chipset: 'CP2102',
      Interface: 'USB 2.0',
      Output: '3.3V / 5V',
      Connector: 'Micro USB'
    },
    image: 'https://picsum.photos/seed/ttl/400/400',
    images: ['https://picsum.photos/seed/ttl/400/400']
  },
  {
    id: 22,
    name: 'IR Remote Control Kit',
    category: 'Miscellaneous',
    brand: 'Generic',
    price: 150,
    rating: 3,
    inStock: true,
    specs: {
      Distance: '8m',
      Frequency: '38KHz',
      Includes: 'Remote + Receiver',
      Battery: 'CR2025'
    },
    image: 'https://picsum.photos/seed/ir/400/400',
    images: ['https://picsum.photos/seed/ir/400/400']
  },
  {
    id: 23,
    name: 'Ceramic Capacitor Assortment 300pcs',
    category: 'Passive Components',
    brand: 'Generic',
    price: 350,
    rating: 4,
    inStock: true,
    specs: {
      Range: '2pF - 100nF',
      Voltage: '50V',
      Quantity: '30 Values',
      Tolerance: '±10%'
    },
    image: 'https://picsum.photos/seed/capacitor/400/400',
    images: ['https://picsum.photos/seed/capacitor/400/400']
  },
  {
    id: 24,
    name: 'ST-Link V2 Programmer for STM8/STM32',
    category: 'Programmers Devices',
    brand: 'ST',
    price: 550,
    rating: 5,
    inStock: true,
    specs: {
      Interface: 'USB 2.0',
      Speed: '12 Mbps',
      Target: 'STM8, STM32',
      Voltage: '3.3V / 5V'
    },
    image: 'https://picsum.photos/seed/stlink/400/400',
    images: ['https://picsum.photos/seed/stlink/400/400']
  },
  {
    id: 25,
    name: '18650 Battery Holder 2-Cell',
    category: 'Batteries',
    brand: 'Generic',
    price: 80,
    rating: 4,
    inStock: true,
    specs: {
      Capacity: '2 x 18650',
      Output: 'Series (7.4V)',
      Material: 'ABS Plastic',
      Pin: 'Wire Leads'
    },
    image: 'https://picsum.photos/seed/holder/400/400',
    images: ['https://picsum.photos/seed/holder/400/400']
  },
  {
    id: 26,
    name: 'Breadboard MB-102 830 Points',
    category: 'General Electronics',
    brand: 'Generic',
    price: 250,
    rating: 5,
    inStock: true,
    specs: {
      Points: '830',
      Rails: '2 Power Rails',
      Size: '16.5 x 5.5 cm',
      Backing: 'Self-adhesive'
    },
    image: 'https://picsum.photos/seed/breadboard/400/400',
    images: ['https://picsum.photos/seed/breadboard/400/400']
  },
  {
    id: 27,
    name: 'Mini Water Pump 3-6V',
    category: 'Motors',
    brand: 'Generic',
    price: 180,
    rating: 4,
    inStock: true,
    specs: {
      Voltage: '3V - 6V DC',
      Flow: '100 L/H',
      Lift: '0.5m',
      Type: 'Submersible'
    },
    image: 'https://picsum.photos/seed/pump/400/400',
    images: ['https://picsum.photos/seed/pump/400/400']
  },
  {
    id: 28,
    name: 'TP4056 Lipo Battery Charging Module',
    category: 'Devices Modules',
    brand: 'Generic',
    price: 45,
    rating: 5,
    inStock: true,
    specs: {
      Voltage: '5V Micro USB',
      Current: '1A (Adjustable)',
      CutOff: '4.2V',
      Protection: 'Included'
    },
    image: 'https://picsum.photos/seed/tp4056/400/400',
    images: ['https://picsum.photos/seed/tp4056/400/400']
  },
  {
    id: 29,
    name: '24V 10A Switching Power Supply',
    category: 'Power Electronics',
    brand: 'Generic',
    price: 1850,
    rating: 5,
    inStock: true,
    specs: {
      Input: '110/220V AC',
      Output: '24V DC',
      Power: '240W',
      Material: 'Metal Case'
    },
    image: 'https://picsum.photos/seed/psu/400/400',
    images: ['https://picsum.photos/seed/psu/400/400']
  },
  {
    id: 30,
    name: 'Digital Multimeter XL830L',
    category: 'Tools & Kits',
    brand: 'Generic',
    price: 750,
    rating: 4,
    inStock: true,
    specs: {
      Display: 'LCD Backlight',
      Functions: 'V, A, Ω, Diode',
      Battery: '9V Included',
      Protection: 'Fuse'
    },
    image: 'https://picsum.photos/seed/meter/400/400',
    images: ['https://picsum.photos/seed/meter/400/400']
  },
  {
    id: 31,
    name: 'BC547 NPN Transistor (Pack of 50)',
    category: 'Transistors',
    brand: 'NXP',
    price: 120,
    rating: 5,
    inStock: true,
    specs: {
      Type: 'NPN',
      Current: '100mA',
      Voltage: '45V',
      Package: 'TO-92'
    },
    image: 'https://picsum.photos/seed/bc547/400/400',
    images: ['https://picsum.photos/seed/bc547/400/400']
  },
  {
    id: 32,
    name: 'OLED Display 0.96 inch I2C',
    category: 'Display & Camera',
    brand: 'Generic',
    price: 350,
    rating: 4,
    inStock: true,
    specs: {
      Size: '0.96 inch',
      Resolution: '128 x 64',
      Interface: 'I2C',
      Color: 'Blue/Yellow'
    },
    image: 'https://picsum.photos/seed/oled/400/400',
    images: ['https://picsum.photos/seed/oled/400/400']
  },
  {
    id: 33,
    name: 'Esp32-CAM Development Board',
    category: 'Display & Camera',
    brand: 'Espressif',
    price: 950,
    rating: 5,
    inStock: true,
    specs: {
      Camera: 'OV2640',
      CPU: 'Dual-core 32-bit',
      'Wi-Fi': '802.11 b/g/n',
      Flash: 'Built-in 4MB'
    },
    image: 'https://picsum.photos/seed/esp32cam/400/400',
    images: ['https://picsum.photos/seed/esp32cam/400/400']
  },
  {
    id: 34,
    name: 'Arduino Mega 2560 R3',
    category: 'Development Board',
    brand: 'Arduino',
    price: 1850,
    rating: 5,
    inStock: true,
    specs: {
      Chip: 'ATmega2560',
      Memory: '256KB Flash',
      IO: '54 Digital / 16 Analog',
      Voltage: '7V - 12V'
    },
    image: 'https://picsum.photos/seed/mega/400/400',
    images: ['https://picsum.photos/seed/mega/400/400']
  },
  {
    id: 35,
    name: 'NRF24L01+ 2.4GHz Wireless Module',
    category: 'Remote Communications',
    brand: 'Nordic',
    price: 180,
    rating: 4,
    inStock: true,
    specs: {
      Frequency: '2.4 GHz',
      Range: '100m (LoS)',
      Interface: 'SPI',
      Voltage: '1.9V - 3.6V'
    },
    image: 'https://picsum.photos/seed/nrf/400/400',
    images: ['https://picsum.photos/seed/nrf/400/400']
  },
  {
    id: 36,
    name: '10k Ohm Potentiometer',
    category: 'Resistors',
    brand: 'Generic',
    price: 45,
    rating: 4,
    inStock: true,
    specs: {
      Resistance: '10k Ω',
      Type: 'Rotary Linear',
      Shaft: '6mm',
      Material: 'Carbon Film'
    },
    image: 'https://picsum.photos/seed/pot/400/400',
    images: ['https://picsum.photos/seed/pot/400/400']
  },
  {
    id: 37,
    name: '5V Active Buzzer',
    category: 'Miscellaneous',
    brand: 'Generic',
    price: 35,
    rating: 3,
    inStock: true,
    specs: {
      Voltage: '5V',
      Frequency: '2300 Hz',
      Type: 'Active',
      Size: '12mm'
    },
    image: 'https://picsum.photos/seed/buzzer/400/400',
    images: ['https://picsum.photos/seed/buzzer/400/400']
  },
  {
    id: 38,
    name: 'Inductor Core Set 50pcs',
    category: 'Passive Components',
    brand: 'Generic',
    price: 250,
    rating: 4,
    inStock: true,
    specs: {
      Range: '10uH - 1mH',
      Type: 'Through-hole',
      Quantity: '10 Values',
      Tolerance: '±10%'
    },
    image: 'https://picsum.photos/seed/inductor/400/400',
    images: ['https://picsum.photos/seed/inductor/400/400']
  },
  {
    id: 39,
    name: 'IC Socket Kit 66pcs',
    category: 'Cables & Connectors',
    brand: 'Generic',
    price: 450,
    rating: 5,
    inStock: true,
    specs: {
      Sizes: '6 to 28 Pins',
      Type: 'DIP',
      Quantity: '66 pcs',
      Case: 'Included'
    },
    image: 'https://picsum.photos/seed/socket/400/400',
    images: ['https://picsum.photos/seed/socket/400/400']
  },
  {
    id: 40,
    name: 'USB Soldering Iron 8W',
    category: 'Tools & Kits',
    brand: 'Generic',
    price: 450,
    rating: 4,
    inStock: true,
    specs: {
      Power: '8W',
      Source: 'USB 5V',
      HeatTime: '< 15 sec',
      CoolTime: '< 30 sec'
    },
    image: 'https://picsum.photos/seed/usbsoldering/400/400',
    images: ['https://picsum.photos/seed/usbsoldering/400/400']
  },
  {
    id: 41,
    name: '6-DOF Aluminum Robot Arm',
    category: 'Robotics',
    brand: 'Lewansoul',
    price: 8500,
    rating: 5,
    inStock: true,
    specs: {
      DOF: '6 Degrees of Freedom',
      Material: 'Aluminum Alloy',
      Servos: '6 x Digital Servos',
      Controller: 'Compatible with Arduino'
    },
    image: 'https://picsum.photos/seed/robotarm/400/400',
    images: ['https://picsum.photos/seed/robotarm/400/400']
  },
  {
    id: 42,
    name: 'Industrial PLC Controller FX1N-14MT',
    category: 'Industrial Electronics',
    brand: 'Mitsubishi Compatible',
    price: 4500,
    rating: 4,
    inStock: true,
    specs: {
      Inputs: '8 Channels',
      Outputs: '6 Channels',
      Power: '24V DC',
      Communication: 'RS232'
    },
    image: 'https://picsum.photos/seed/plc/400/400',
    images: ['https://picsum.photos/seed/plc/400/400']
  },
  {
    id: 43,
    name: 'OP-AMP LM358 (Pack of 10)',
    category: 'IC/Integrated Circuit',
    brand: 'TI',
    price: 120,
    rating: 5,
    inStock: true,
    specs: {
      Type: 'Dual OP-AMP',
      Package: 'DIP-8',
      Voltage: '3V - 32V',
      Gain: '100 dB'
    },
    image: 'https://picsum.photos/seed/lm358/400/400',
    images: ['https://picsum.photos/seed/lm358/400/400']
  },
  {
    id: 44,
    name: 'CNC Shield V3 Expansion Board',
    category: 'Shields Expansion Board',
    brand: 'Generic',
    price: 320,
    rating: 5,
    inStock: true,
    specs: {
      Compatibility: 'Uno',
      Drivers: 'Supports 4x A4988',
      Firmware: 'GRBL Compatible',
      Voltage: '12V-36V'
    },
    image: 'https://picsum.photos/seed/cncshield/400/400',
    images: ['https://picsum.photos/seed/cncshield/400/400']
  },
  {
    id: 45,
    name: '4x4 Matrix Membrane Keypad',
    category: 'Relay & Switches',
    brand: 'Generic',
    price: 120,
    rating: 4,
    inStock: true,
    specs: {
      Buttons: '16',
      Interface: '8-pin Header',
      Material: 'Flexible Membrane',
      Size: '70 x 77 mm'
    },
    image: 'https://picsum.photos/seed/keypad/400/400',
    images: ['https://picsum.photos/seed/keypad/400/400']
  },
  {
    id: 46,
    name: 'DC Power Jack 5.5x2.1mm (10pcs)',
    category: 'General Electronics',
    brand: 'Generic',
    price: 150,
    rating: 5,
    inStock: true,
    specs: {
      Size: '5.5 x 2.1 mm',
      Type: 'Female Panel Mount',
      Material: 'Plastic/Metal',
      Quantity: '10 pcs'
    },
    image: 'https://picsum.photos/seed/dcjack/400/400',
    images: ['https://picsum.photos/seed/dcjack/400/400']
  }
];

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [activeTab, setActiveTab] = useState<'register' | 'login'>('register');
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminActiveTab, setAdminActiveTab] = useState<'DASHBOARD' | 'PRODUCTS' | 'CATEGORIES' | 'ORDERS' | 'CUSTOMERS' | 'ADMINS'>('DASHBOARD');
  
  // Admin Management State
  const [admins, setAdmins] = useState([
    { id: 1, username: 'admin', password: 'bridge2026', role: 'SUPER_ADMIN', lastLogin: new Date().toLocaleDateString() }
  ]);
  const [isEnrollAdminOpen, setIsEnrollAdminOpen] = useState(false);
  const [newAdminForm, setNewAdminForm] = useState({ username: '', password: '', role: 'MODERATOR' });
  const [passwordUpdateForm, setPasswordUpdateForm] = useState({ username: 'admin', newPassword: '' });
  const [adminNotifications, setAdminNotifications] = useState<{id: string, text: string, type: 'order' | 'security', time: string}[]>([]);

  const [customers, setCustomers] = useState([
    { name: 'Kabir Ahmed', email: 'kabir@enterprise.com', mobile: '01712345678', totalOrders: 12, totalValue: '৳145,000', joined: 'Mar 12, 2024', status: 'VIP', isEnabled: true },
    { name: 'Nusrat Jahan', email: 'nusrat.j@gmail.com', mobile: '01812345679', totalOrders: 3, totalValue: '৳5,400', joined: 'Apr 02, 2026', status: 'ACTIVE', isEnabled: true },
    { name: 'Tanvir Islam', email: 'tanvir@outlook.com', mobile: '01912345680', totalOrders: 1, totalValue: '৳1,850', joined: 'Apr 28, 2026', status: 'NEW', isEnabled: true },
    { name: 'Farhana Yeasmin', email: 'farha.yeas@web.io', mobile: '01512345681', totalOrders: 8, totalValue: '৳84,200', joined: 'Jan 15, 2025', status: 'VIP', isEnabled: true },
  ]);

  const toggleUserStatus = (email: string) => {
    setCustomers(prev => prev.map(c => 
      c.email === email ? { ...c, isEnabled: !c.isEnabled } : c
    ));
    const user = customers.find(c => c.email === email);
    if (user) {
      setAdminNotifications(prev => [{
        id: Math.random().toString(36).substring(7),
        text: `Security check: User ${user.username || user.name} access ${user.isEnabled ? 'disabled' : 'enabled'}`,
        type: 'security',
        time: 'Just now'
      }, ...prev]);
    }
  };

  const handleEnrollAdmin = () => {
    if (!newAdminForm.username || !newAdminForm.password) {
      alert('Please provide both username and encryption key');
      return;
    }
    const newId = admins.length > 0 ? Math.max(...admins.map(a => a.id)) + 1 : 1;
    setAdmins([...admins, { 
      id: newId, 
      username: newAdminForm.username, 
      password: newAdminForm.password,
      role: newAdminForm.role,
      lastLogin: 'NEVER'
    }]);
    setNewAdminForm({ username: '', password: '', role: 'MODERATOR' });
    setIsEnrollAdminOpen(false);
    alert('Security Clearance Granted: New Administrator Enrolled');
  };

  const handleUpdateAdminPassword = () => {
    if (!passwordUpdateForm.newPassword) {
      alert('Please enter a new encryption key');
      return;
    }
    setAdmins(admins.map(adm => 
      adm.username === passwordUpdateForm.username 
        ? { ...adm, password: passwordUpdateForm.newPassword } 
        : adm
    ));
    setPasswordUpdateForm(prev => ({ ...prev, newPassword: '' }));
    alert(`Protocol Success: Encryption key updated for ${passwordUpdateForm.username}`);
  };
  
  // User Portal States
  const [activeView, setActiveView] = useState<'STORE' | 'CART' | 'ACCOUNT'>('STORE');
  const [accountActiveTab, setAccountActiveTab] = useState<'ORDERS' | 'PROFILE'>('ORDERS');
  const [currentUser, setCurrentUser] = useState<{ email: string; name: string; joined: string; mobile: string } | null>(null);
  const [userCredentials, setUserCredentials] = useState({ email: '', password: '', mobile: '' });
  const [checkoutForm, setCheckoutForm] = useState({ email: '', mobile: '' });
  const [userOrders, setUserOrders] = useState<any[]>([]);
  const [isOrderSuccess, setIsOrderSuccess] = useState(false);
  const [isAuthPortalOpen, setIsAuthPortalOpen] = useState(false);
  const [authPortalTab, setAuthPortalTab] = useState<'USER' | 'ADMIN'>('USER');

  const handleUserLogin = () => {
    if (userCredentials.email && userCredentials.password) {
      const customer = customers.find(c => c.email === userCredentials.email);
      if (customer && !customer.isEnabled) {
        alert('Access Denied: Your account has been disabled by administration.');
        return;
      }

      setCurrentUser({
        email: userCredentials.email,
        name: userCredentials.email.split('@')[0].toUpperCase(),
        joined: customer?.joined || new Date().toLocaleDateString(),
        mobile: customer?.mobile || userCredentials.mobile || ''
      });
      setCheckoutForm(prev => ({ 
        ...prev, 
        email: userCredentials.email,
        mobile: customer?.mobile || prev.mobile 
      }));
      setActiveTab('login');
      setUserCredentials({ email: '', password: '', mobile: '' });
      setIsAuthPortalOpen(false);
    }
  };

  const handleUserRegister = () => {
    if (userCredentials.email && userCredentials.password && userCredentials.mobile) {
      const existing = customers.find(c => c.email === userCredentials.email);
      if (!existing) {
        setCustomers([...customers, {
          name: userCredentials.email.split('@')[0].toUpperCase(),
          email: userCredentials.email,
          mobile: userCredentials.mobile,
          totalOrders: 0,
          totalValue: '৳0',
          joined: new Date().toLocaleDateString(),
          status: 'NEW',
          isEnabled: true
        }]);
      }
      handleUserLogin();
    } else {
      alert('Please provide Email, Password, and Mobile number for registration');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveView('STORE');
  };
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isEditProductOpen, setIsEditProductOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);

  const handleRemoveProduct = (id: number) => {
    if (window.confirm('PROTOCOL WARNING: Are you sure you want to decommission this product and remove it from active inventory?')) {
      const product = products.find(p => p.id === id);
      setProducts(products.filter(p => p.id !== id));
      setAdminNotifications(prev => [{
        id: Math.random().toString(36).substring(7),
        text: `Inventory Update: Product "${product?.name}" decommissioned and removed from system.`,
        type: 'security',
        time: 'Just now'
      }, ...prev]);
    }
  };

  const handleUpdateProduct = (updatedProduct: any) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    setAdminNotifications(prev => [{
      id: Math.random().toString(36).substring(7),
      text: `Inventory Update: Product profile for "${updatedProduct.name}" synchronized and updated.`,
      type: 'order',
      time: 'Just now'
    }, ...prev]);
    setIsEditProductOpen(false);
    setEditingProduct(null);
  };
  const [selectedInvoice, setSelectedInvoice] = useState<any | null>(null);
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = () => {
    if (!invoiceRef.current || !selectedInvoice) return;
    
    const element = invoiceRef.current;
    const opt = {
      margin: 10,
      filename: `Invoice_${selectedInvoice.id}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    } as any;

    html2pdf().set(opt).from(element).save();
  };
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Arduino',
    brand: '',
    price: '',
    inStock: true,
    images: [] as string[]
  });
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: ''
  });

  const handleAdminLogin = () => {
    const admin = admins.find(a => a.username === adminUser && a.password === adminPass);
    if (admin) {
      setIsAdminMode(true);
      setAdminUser('');
      setAdminPass('');
      setIsAuthPortalOpen(false);
      // Update last login
      setAdmins(admins.map(a => a.username === admin.username ? { ...a, lastLogin: new Date().toLocaleDateString() } : a));
    } else {
      alert('Access Denied: Invalid Credentials');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminMode(false);
    setAdminActiveTab('DASHBOARD');
  };
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewProduct(prev => ({ 
            ...prev, 
            images: [...prev.images, reader.result as string] 
          }));
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const removeUploadImage = (index: number) => {
    setNewProduct(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const [selectedProduct, setSelectedProduct] = useState<typeof INITIAL_PRODUCTS[0] | null>(null);
  const [cartItems, setCartItems] = useState<{product: typeof INITIAL_PRODUCTS[0], quantity: number}[]>([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handleProductSelect = (product: typeof INITIAL_PRODUCTS[0] | null) => {
    setSelectedProduct(product);
    setActiveImageIndex(0);
  };

  const handleAddToCart = (product: typeof INITIAL_PRODUCTS[0]) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [onlyInStock, setOnlyInStock] = useState(false);

  const ITEMS_PER_PAGE = 12;

  const filteredProducts = products.filter(product => {
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesStock = !onlyInStock || product.inStock;
    return matchesCategory && matchesSearch && matchesPrice && matchesStock;
  });

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  if (isAdminMode) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
        {/* Admin Sidebar */}
        <aside className="w-80 bg-tech-dark h-screen sticky top-0 flex flex-col p-8 text-white">
          <div className="flex items-center gap-4 mb-16 px-2">
            <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center p-1.5 ring-4 ring-[#12B0A6]/20">
              <img src={IMAGES.logo} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="text-xl font-display font-black tracking-tighter leading-none">TECHBRIDGE</p>
              <p className="text-[10px] font-black text-tech-orange tracking-[0.3em] uppercase mt-1">Admin OS</p>
            </div>
          </div>

          <nav className="flex-grow space-y-2">
            <AdminNavItem 
              icon={<Home className="w-5 h-5" />} 
              label="DASHBOARD" 
              active={adminActiveTab === 'DASHBOARD'} 
              onClick={() => setAdminActiveTab('DASHBOARD')}
            />
            <AdminNavItem 
              icon={<Box className="w-5 h-5" />} 
              label="PRODUCTS" 
              active={adminActiveTab === 'PRODUCTS'} 
              onClick={() => setAdminActiveTab('PRODUCTS')}
              badge={products.length.toString()} 
            />
            <AdminNavItem 
              icon={<ChevronRight className="w-5 h-5" />} 
              label="CATEGORIES" 
              active={adminActiveTab === 'CATEGORIES'} 
              onClick={() => setAdminActiveTab('CATEGORIES')}
              badge={categories.length.toString()} 
            />
            <AdminNavItem 
              icon={<ShoppingCart className="w-5 h-5" />} 
              label="ORDERS" 
              active={adminActiveTab === 'ORDERS'} 
              onClick={() => setAdminActiveTab('ORDERS')}
              badge="14" 
            />
            <AdminNavItem 
              icon={<User className="w-5 h-5" />} 
              label="CUSTOMERS" 
              active={adminActiveTab === 'CUSTOMERS'} 
              onClick={() => setAdminActiveTab('CUSTOMERS')}
            />
            <AdminNavItem 
              icon={<ShieldCheck className="w-5 h-5" />} 
              label="ADMINS & ROLES" 
              active={adminActiveTab === 'ADMINS'} 
              onClick={() => setAdminActiveTab('ADMINS')}
            />
          </nav>

          <div className="mt-auto space-y-4 pt-8 border-t border-white/5">
            <div className="flex items-center gap-4 px-4 py-3 bg-white/5 rounded-2xl border border-white/5">
              <div className="w-10 h-10 rounded-full bg-tech-orange flex items-center justify-center font-black text-xs">A</div>
              <div>
                <p className="text-xs font-bold">Admin Root</p>
                <p className="text-[10px] text-white/40">Super Administrator</p>
              </div>
            </div>
            <button 
              onClick={handleAdminLogout}
              className="w-full flex items-center gap-4 px-6 py-4 bg-tech-orange/10 text-tech-orange rounded-2xl font-black text-[10px] tracking-widest hover:bg-tech-orange hover:text-white transition-all uppercase"
            >
              <LogOut className="w-4 h-4" />
              TERMINATE SESSION
            </button>
          </div>
        </aside>

        {/* Admin Main Content */}
        <main className="flex-grow p-12 overflow-y-auto">
          {/* Add Product Modal */}
          <AnimatePresence>
            {isAddProductOpen && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] flex items-center justify-center p-8"
              >
                <div className="absolute inset-0 bg-tech-blue/90 backdrop-blur-xl" onClick={() => setIsAddProductOpen(false)} />
                <motion.div 
                  initial={{ scale: 0.9, y: 40, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.9, y: 40, opacity: 0 }}
                  className="relative w-full max-w-xl bg-white rounded-[3rem] p-12 shadow-2xl overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-10">
                    <h2 className="text-3xl font-display font-black text-tech-blue tracking-tight">PROVISION PRODUCT</h2>
                    <button onClick={() => setIsAddProductOpen(false)} className="p-2 bg-gray-100 rounded-full hover:bg-tech-orange hover:text-white transition-all">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-6 overflow-y-auto max-h-[70vh] pr-4 custom-scrollbar">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Product Nomenclature</label>
                      <input 
                        type="text" 
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-tech-orange focus:bg-white transition-all font-bold text-tech-blue"
                        placeholder="e.g. Raspberry Pi 5"
                      />
                    </div>

                    <div className="mb-8">
                      <label className="text-[10px] font-black text-gray-400 tracking-widest uppercase mb-4 block">Product Visuals (Multiple Supported)</label>
                      <div className="space-y-6">
                        <div className="flex flex-wrap gap-4">
                          {newProduct.images.map((img, idx) => (
                            <div key={idx} className="relative w-24 h-24 bg-gray-50 border border-gray-100 rounded-2xl overflow-hidden group">
                              <img src={img} alt="" className="w-full h-full object-cover" />
                              <button 
                                onClick={() => removeUploadImage(idx)}
                                className="absolute inset-0 bg-rose-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                          <div className="w-24 h-24 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center overflow-hidden group hover:border-tech-orange transition-all relative">
                            <Upload className="w-5 h-5 text-gray-300 group-hover:text-tech-orange transition-colors" />
                            <input 
                              type="file" 
                              accept="image/*"
                              multiple
                              onChange={handleImageUpload}
                              className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-[10px] font-bold text-gray-400 leading-relaxed">
                            Upload PNG, JPG or WEBP high-resolution renders.<br />
                            First image will be used as primary thumbnail.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Category Tag</label>
                        <select 
                          value={newProduct.category}
                          onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-tech-orange focus:bg-white transition-all font-bold text-tech-blue appearance-none"
                        >
                          {categories.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Unit Price (৳)</label>
                        <input 
                          type="number" 
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-tech-orange focus:bg-white transition-all font-bold text-tech-blue"
                          placeholder="0.00"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Manufacturer / Brand</label>
                      <input 
                        type="text" 
                        value={newProduct.brand}
                        onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-tech-orange focus:bg-white transition-all font-bold text-tech-blue"
                        placeholder="e.g. Waveshare"
                      />
                    </div>

                    <div className="flex items-center gap-4 py-4">
                      <div className="flex-grow">
                        <p className="text-xs font-bold text-tech-blue">Initial Stock Status</p>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest">Available for immediate shipping</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={newProduct.inStock}
                          onChange={(e) => setNewProduct({...newProduct, inStock: e.target.checked})}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tech-orange"></div>
                      </label>
                    </div>

                    <button 
                      onClick={() => {
                        const product = {
                          id: products.length + 1,
                          name: newProduct.name,
                          category: newProduct.category,
                          brand: newProduct.brand || 'Generic',
                          price: Number(newProduct.price) || 0,
                          rating: 5,
                          inStock: newProduct.inStock,
                          specs: { Dimensions: 'TBD', Weight: 'TBD', Power: 'TBD' },
                          image: newProduct.images[0] || 'https://picsum.photos/seed/' + Math.random() + '/400/400',
                          images: newProduct.images.length > 0 ? newProduct.images : ['https://picsum.photos/seed/' + Math.random() + '/400/400'],
                          description: `Professional grade ${newProduct.category} product designed for high-performance engineering applications.`
                        };
                        setProducts([...products, product]);
                        setAdminNotifications(prev => [{
                          id: Math.random().toString(36).substring(7),
                          text: `Inventory Alert: New product "${product.name}" provisioned to system catalog.`,
                          type: 'order',
                          time: 'Just now'
                        }, ...prev]);
                        setIsAddProductOpen(false);
                        setNewProduct({ name: '', category: 'Arduino', brand: '', price: '', inStock: true, images: [] });
                        alert('Product data archived to system registry.');
                      }}
                      className="w-full py-5 bg-tech-blue text-white rounded-2xl font-display font-black text-[10px] tracking-[0.3em] shadow-2xl shadow-tech-blue/20 hover:bg-tech-orange transition-all uppercase mt-4"
                    >
                      COMMIT TO ARCHIVE
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {isEditProductOpen && editingProduct && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] flex items-center justify-center p-8"
              >
                <div className="absolute inset-0 bg-tech-dark/90 backdrop-blur-xl" onClick={() => setIsEditProductOpen(false)} />
                <motion.div 
                  initial={{ scale: 0.9, y: 40, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.9, y: 40, opacity: 0 }}
                  className="relative w-full max-w-xl bg-white rounded-[3rem] p-12 shadow-2xl overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-10">
                    <div>
                      <h2 className="text-3xl font-display font-black text-tech-blue tracking-tight uppercase">REVISE SKU</h2>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Management Protocol: ID-{editingProduct.id}</p>
                    </div>
                    <button onClick={() => setIsEditProductOpen(false)} className="p-3 bg-gray-50 text-gray-400 rounded-2xl hover:bg-tech-orange hover:text-white transition-all">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-6 overflow-y-auto max-h-[70vh] pr-4 custom-scrollbar">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Product Name</label>
                      <input 
                        type="text" 
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-tech-orange focus:bg-white transition-all font-bold text-tech-blue"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Category Taxonomy</label>
                        <select 
                          value={editingProduct.category}
                          onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-tech-orange transition-all font-bold text-tech-blue appearance-none"
                        >
                          {categories.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Price Point (৳)</label>
                        <input 
                          type="number" 
                          value={editingProduct.price}
                          onChange={(e) => setEditingProduct({...editingProduct, price: parseFloat(e.target.value) || 0})}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-tech-orange transition-all font-bold text-tech-blue"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4 py-4 px-6 bg-gray-50 rounded-2xl border border-gray-100">
                      <div className="flex-grow">
                        <p className="text-xs font-bold text-tech-blue uppercase tracking-tight">Active Stock Distribution</p>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Status: {editingProduct.inStock ? 'ONLINE' : 'OFFLINE'}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={editingProduct.inStock}
                          onChange={(e) => setEditingProduct({...editingProduct, inStock: e.target.checked})}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tech-orange"></div>
                      </label>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <button 
                        onClick={() => setIsEditProductOpen(false)}
                        className="py-5 bg-gray-100 text-gray-400 rounded-2xl font-display font-black text-[10px] tracking-[0.2em] hover:bg-gray-200 transition-all uppercase"
                      >
                        Abort
                      </button>
                      <button 
                        onClick={() => handleUpdateProduct(editingProduct)}
                        className="py-5 bg-tech-blue text-white rounded-2xl font-display font-black text-[10px] tracking-[0.2em] shadow-2xl shadow-tech-blue/20 hover:bg-tech-orange transition-all uppercase"
                      >
                        Commit Sync
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Invoice Modal */}
          <AnimatePresence>
            {selectedInvoice && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] flex items-center justify-center p-8 overflow-y-auto"
              >
                <div className="absolute inset-0 bg-tech-blue/95 backdrop-blur-2xl" onClick={() => setSelectedInvoice(null)} />
                <motion.div 
                  initial={{ scale: 0.9, y: 40, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.9, y: 40, opacity: 0 }}
                  className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
                >
                  {/* Modal Header Controls */}
                  <div className="absolute top-8 right-8 flex items-center gap-3 z-10 print:hidden">
                    <button 
                      onClick={handleDownloadPDF}
                      className="p-3 bg-gray-50 text-tech-blue rounded-xl hover:bg-tech-orange hover:text-white transition-all shadow-sm flex items-center gap-2 text-[10px] font-black tracking-widest uppercase"
                    >
                      <Download className="w-4 h-4" />
                      PDF
                    </button>
                    <button 
                      onClick={() => window.print()}
                      className="p-3 bg-tech-blue text-white rounded-xl hover:bg-tech-orange transition-all shadow-xl shadow-tech-blue/20 flex items-center gap-2 text-[10px] font-black tracking-widest uppercase"
                    >
                      <Printer className="w-4 h-4" />
                      PRINT
                    </button>
                    <button 
                      onClick={() => setSelectedInvoice(null)}
                      className="p-3 bg-gray-100 text-gray-500 rounded-xl hover:bg-tech-orange hover:text-white transition-all shadow-sm"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Invoice Content */}
                  <div 
                    ref={invoiceRef} 
                    className="p-16 max-h-[90vh] overflow-y-auto scrollbar-hide print:p-0 print:max-h-none print:overflow-visible invoice-safe-colors"
                  >
                    {/* Header: Company Info */}
                    <div className="flex justify-between items-start mb-16 border-b border-gray-100 pb-16">
                      <div className="flex items-center gap-6">
                        <div className="h-20 w-20 rounded-[2rem] bg-tech-blue flex items-center justify-center p-4 shadow-2xl shadow-tech-blue/30">
                          <img src={IMAGES.logo} alt="Logo" className="w-full h-full object-contain invert" />
                        </div>
                        <div>
                          <h1 className="text-3xl font-display font-black text-tech-blue tracking-tighter">TECHBRIDGE</h1>
                          <p className="text-[10px] font-black text-tech-orange tracking-[0.4em] uppercase">Automation Solutions</p>
                          <div className="mt-4 text-[10px] font-bold text-gray-400 space-y-1">
                            <p>Level 12, Tech Hub, Dhaka 1212</p>
                            <p>support@techbridge.com | +880 1234 567890</p>
                            <p>BIN: 129384756-0101</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="inline-block px-4 py-2 bg-tech-orange/10 rounded-lg mb-6">
                          <span className="text-[10px] font-black text-tech-orange tracking-widest uppercase">TAX INVOICE</span>
                        </div>
                        <p className="text-sm font-black text-tech-blue uppercase tracking-widest">{selectedInvoice.id}</p>
                        <p className="text-xs font-bold text-gray-400 mt-1">{selectedInvoice.date}</p>
                      </div>
                    </div>

                    {/* Client & Shipping Info */}
                    <div className="grid grid-cols-2 gap-16 mb-16">
                      <div>
                        <h4 className="text-[10px] font-black text-gray-300 tracking-widest uppercase mb-4">BILLING TO</h4>
                        <p className="text-xl font-display font-black text-tech-blue mb-2">{selectedInvoice.user}</p>
                        <div className="text-xs font-medium text-gray-500 space-y-1">
                          <p>Dhaka, Bangladesh</p>
                          <p>Customer ID: {Math.random().toString(36).substring(7).toUpperCase()}</p>
                          <p>Payment Status: <span className="font-black text-green-500">{selectedInvoice.payment}</span></p>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-black text-gray-300 tracking-widest uppercase mb-4">ORDER METRICS</h4>
                        <div className="grid grid-cols-2 gap-8 text-xs">
                          <div>
                            <p className="text-gray-400 font-bold mb-1 uppercase tracking-widest text-[9px]">Method</p>
                            <p className="font-black text-tech-blue">Standard Courier</p>
                          </div>
                          <div>
                            <p className="text-gray-400 font-bold mb-1 uppercase tracking-widest text-[9px]">Packaging</p>
                            <p className="font-black text-tech-blue">Anti-Static Pro</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Items Table */}
                    <div className="mb-16">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="text-[10px] font-black text-gray-400 tracking-widest uppercase border-b border-gray-100">
                            <th className="py-6">Component SKU</th>
                            <th className="py-6 text-center">Unit</th>
                            <th className="py-6 text-center">Qty</th>
                            <th className="py-6 text-right">Ext. Price</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {[
                            { name: 'Industrial 3D Printer Pro v2', qty: 1, price: 45000 },
                            { name: 'Precision Cooling Kit', qty: 2, price: 1250 },
                          ].map((item, i) => (
                            <tr key={i} className="text-xs">
                              <td className="py-6">
                                <p className="font-black text-tech-blue">{item.name}</p>
                                <p className="text-[9px] text-gray-400 font-bold tracking-widest uppercase">Hardware Segment</p>
                              </td>
                              <td className="py-6 text-center font-bold text-gray-500">৳{item.price.toLocaleString()}</td>
                              <td className="py-6 text-center font-black text-tech-blue">{item.qty}</td>
                              <td className="py-6 text-right font-black text-tech-blue">৳{(item.price * item.qty).toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Totals Section */}
                    <div className="flex justify-end border-t-2 border-tech-blue pt-12">
                      <div className="w-80 space-y-4">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400 font-bold uppercase tracking-widest">Subtotal</span>
                          <span className="font-black text-tech-blue">৳{selectedInvoice.total}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400 font-bold uppercase tracking-widest">VAT (5%)</span>
                          <span className="font-black text-tech-blue">৳{(parseInt(selectedInvoice.total.replace(/[^\d]/g, '')) * 0.05).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center bg-tech-blue text-white p-6 rounded-2xl shadow-xl shadow-tech-blue/20">
                          <span className="text-[10px] font-black tracking-widest uppercase">Grand Total</span>
                          <span className="text-2xl font-display font-black text-tech-orange">{selectedInvoice.total}</span>
                        </div>
                      </div>
                    </div>

                    {/* Footer note */}
                    <div className="mt-20 pt-10 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <FileText className="w-8 h-8 text-tech-blue/10" />
                        <div>
                          <p className="text-[10px] font-black text-tech-blue uppercase tracking-widest mb-1">Electronic Verification</p>
                          <p className="text-[9px] text-gray-400 font-medium">This document is digitally signed and doesn't require a physical seal.</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-tech-blue uppercase tracking-widest mb-1">Thank you for choosing TechBridge</p>
                        <p className="text-[9px] text-gray-400 font-medium italic">Building the future of automation together.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Add Category Modal */}
          <AnimatePresence>
            {isAddCategoryOpen && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] flex items-center justify-center p-8"
              >
                <div className="absolute inset-0 bg-tech-blue/90 backdrop-blur-xl" onClick={() => setIsAddCategoryOpen(false)} />
                <motion.div 
                  initial={{ scale: 0.9, y: 40, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.9, y: 40, opacity: 0 }}
                  className="relative w-full max-w-xl bg-white rounded-[3rem] p-12 shadow-2xl overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-10">
                    <h2 className="text-3xl font-display font-black text-tech-blue tracking-tight">NEW CATEGORY</h2>
                    <button onClick={() => setIsAddCategoryOpen(false)} className="p-2 bg-gray-100 rounded-full hover:bg-tech-orange hover:text-white transition-all">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Category Name</label>
                      <input 
                        type="text" 
                        value={newCategory.name}
                        onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-tech-orange focus:bg-white transition-all font-bold text-tech-blue"
                        placeholder="e.g. Robotics & Motors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">System Description</label>
                      <textarea 
                        value={newCategory.description}
                        onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-tech-orange focus:bg-white transition-all font-bold text-tech-blue h-32 resize-none"
                        placeholder="Define the scope of this category..."
                      />
                    </div>

                    <button 
                      onClick={() => {
                        setCategories([...categories, { name: newCategory.name, icon: <Box className="w-4 h-4" /> }]);
                        alert('System Category classification updated.');
                        setIsAddCategoryOpen(false);
                        setNewCategory({ name: '', description: '' });
                      }}
                      className="w-full py-5 bg-tech-blue text-white rounded-2xl font-display font-black text-[10px] tracking-[0.3em] shadow-2xl shadow-tech-blue/20 hover:bg-tech-orange transition-all uppercase mt-4"
                    >
                      INITIALIZE CATEGORY
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {adminActiveTab === 'DASHBOARD' ? (
            <>
              <header className="flex justify-between items-end mb-12">
                <div>
                  <h1 className="text-4xl font-display font-black text-tech-blue tracking-tight mb-2">SYSTEM OVERVIEW</h1>
                  <p className="text-sm text-gray-500 font-medium">Real-time store metrics for <span className="text-tech-orange font-bold">{new Date().toLocaleDateString()}</span></p>
                </div>
                <div className="flex gap-4">
                  <div className="relative group">
                    <button className="px-6 py-4 bg-tech-dark text-white rounded-2xl flex items-center gap-3 relative">
                      <Bell className="w-4 h-4" />
                      <span className="text-[10px] font-black tracking-widest uppercase">Logs</span>
                      {adminNotifications.length > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-tech-orange rounded-full flex items-center justify-center text-[10px] font-black border-2 border-white">{adminNotifications.length}</span>
                      )}
                    </button>
                    {/* Notification Dropdown */}
                    <div className="absolute right-0 top-full mt-4 w-96 bg-white rounded-3xl shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[100] overflow-hidden">
                      <div className="p-6 border-b border-gray-50 bg-gray-50/50">
                        <h4 className="text-[10px] font-black text-tech-blue uppercase tracking-widest">Incident History</h4>
                      </div>
                      <div className="max-h-[70vh] overflow-y-auto">
                        {adminNotifications.length === 0 ? (
                          <div className="p-10 text-center text-gray-400 text-[10px] font-black uppercase tracking-widest">No active protocols</div>
                        ) : (
                          adminNotifications.map(n => (
                            <div key={n.id} className="p-6 border-b border-gray-50 hover:bg-gray-50 transition-all flex gap-4">
                              <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.type === 'order' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-tech-orange shadow-[0_0_8px_rgba(255,107,0,0.5)]'}`} />
                              <div>
                                <p className="text-xs font-bold text-tech-blue leading-tight mb-1">{n.text}</p>
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.1em]">{n.time}</p>
                              </div>
                            </div>
                          ))
                        )}
                        {adminNotifications.length > 0 && (
                          <button 
                            onClick={() => setAdminNotifications([])}
                            className="w-full py-4 text-[9px] font-black text-gray-400 hover:text-tech-orange uppercase tracking-widest bg-gray-50/30 transition-colors"
                          >
                            Clear All Logs
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  <button className="px-6 py-4 bg-tech-blue text-white rounded-xl text-[10px] font-black tracking-widest hover:bg-tech-orange transition-all shadow-xl shadow-tech-blue/20 text-xs uppercase">SYSTEM REBOOT</button>
                </div>
              </header>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                <StatCard 
                  label="TOTAL REVENUE" 
                  value={`৳${customers.reduce((acc, c) => acc + (parseInt(c.totalValue.replace(/[^0-9]/g, '')) || 0), 0).toLocaleString()}`} 
                  subValue={`+${((customers.reduce((acc, c) => acc + (parseInt(c.totalValue.replace(/[^0-9]/g, '')) || 0), 0) / 1000000) * 100).toFixed(1)}% vs Target`} 
                  icon={<CreditCard className="text-tech-orange" />} 
                />
                <StatCard 
                  label="ACTIVE USERS" 
                  value={customers.filter(c => c.isEnabled).length.toString()} 
                  subValue={`${customers.filter(c => !c.isEnabled).length} Accounts Blocked`} 
                  icon={<User className="text-blue-500" />} 
                />
                <StatCard 
                  label="ORDER VOLUME" 
                  value={userOrders.length.toString()} 
                  subValue={`${userOrders.filter(o => o.status === 'DEPLOYED').length} Active Protocols`} 
                  icon={<ShoppingCart className="text-green-500" />} 
                />
                <StatCard 
                  label="SYSTEM HEALTH" 
                  value="100%" 
                  subValue="All nodes operational" 
                  icon={<ShieldCheck className="text-rose-500" />} 
                  iconBg="bg-rose-50" 
                />
              </div>

              {/* Recent Activity Table */}
              <div className="bg-white rounded-[3rem] border border-gray-100 neo-shadow overflow-hidden">
                <div className="p-10 border-b border-gray-50 flex items-center justify-between">
                  <h3 className="text-xl font-display font-black text-tech-blue tracking-tight">RECENT TRANSACTIONS</h3>
                  <div className="flex items-center gap-4">
                    <Search className="w-4 h-4 text-gray-400" />
                    <span className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Filtered View</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[800px]">
                      <thead>
                        <tr className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase border-b border-gray-50 text-xs">
                          <th className="px-6 pb-6 font-black">Order ID</th>
                          <th className="px-6 pb-6 font-black">Customer</th>
                          <th className="px-6 pb-6 font-black">Amount</th>
                          <th className="px-6 pb-6 font-black">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {userOrders.slice(0, 10).map(order => (
                          <ActivityRow 
                            key={order.id}
                            id={`#${order.id}`} 
                            user={order.email.split('@')[0].toUpperCase()} 
                            amount={`৳${order.total.toLocaleString()}`} 
                            status={order.status} 
                            isPending={order.status === 'DEPLOYED'}
                          />
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          ) : adminActiveTab === 'PRODUCTS' ? (
            <>
              <header className="flex justify-between items-end mb-12">
                <div>
                  <h1 className="text-4xl font-display font-black text-tech-blue tracking-tight mb-2">INVENTORY CONTROL</h1>
                  <p className="text-sm text-gray-500 font-medium">Manage product listings and stock levels</p>
                </div>
                <button 
                  onClick={() => setIsAddProductOpen(true)}
                  className="px-10 py-5 bg-tech-orange text-white rounded-2xl font-display font-black text-[10px] tracking-[0.2em] shadow-2xl shadow-tech-orange/30 hover:brightness-110 transition-all uppercase flex items-center gap-3"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  PROVISION NEW PRODUCT
                </button>
              </header>

              <div className="bg-white rounded-[3rem] border border-gray-100 neo-shadow overflow-hidden">
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-left min-w-[800px]">
                    <thead>
                      <tr className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase border-b border-gray-50">
                        <th className="px-8 py-6">Product</th>
                        <th className="px-8 py-6">Category</th>
                        <th className="px-8 py-6">Price</th>
                        <th className="px-8 py-6">Status</th>
                        <th className="px-8 py-6">Control</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {products.map(product => (
                        <tr key={product.id} className="group hover:bg-gray-50 transition-colors">
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                              <div className="w-14 h-14 bg-gray-100 rounded-xl p-2 flex items-center justify-center">
                                <img src={product.image} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                              </div>
                              <span className="text-sm font-bold text-tech-blue">{product.name}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <span className="text-[10px] font-black text-gray-400 tracking-widest uppercase">{product.category}</span>
                          </td>
                          <td className="px-8 py-6 text-sm font-black text-tech-blue">৳{product.price.toLocaleString()}</td>
                          <td className="px-8 py-6">
                            <span className={`px-3 py-1 rounded-full text-[9px] font-black tracking-widest ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'}`}>
                              {product.inStock ? 'ACTIVE' : 'OUT OF STOCK'}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                              <button 
                                onClick={() => {
                                  setEditingProduct({ ...product });
                                  setIsEditProductOpen(true);
                                }}
                                className="text-[9px] font-black text-tech-blue tracking-widest hover:text-tech-orange transition-colors uppercase"
                              >
                                Edit
                              </button>
                              <button 
                                onClick={() => handleRemoveProduct(product.id)}
                                className="text-[9px] font-black text-rose-500 tracking-widest hover:text-rose-600 transition-colors uppercase"
                              >
                                Remove
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : adminActiveTab === 'CATEGORIES' ? (
            <>
              <header className="flex justify-between items-end mb-12">
                <div>
                  <h1 className="text-4xl font-display font-black text-tech-blue tracking-tight mb-2">CATEGORY TAXONOMY</h1>
                  <p className="text-sm text-gray-500 font-medium">Structure and classify your equipment catalog</p>
                </div>
                <button 
                  onClick={() => setIsAddCategoryOpen(true)}
                  className="px-10 py-5 bg-tech-orange text-white rounded-2xl font-display font-black text-[10px] tracking-[0.2em] shadow-2xl shadow-tech-orange/30 hover:brightness-110 transition-all uppercase flex items-center gap-3"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  ADD NEW CATEGORY
                </button>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((cat) => (
                  <div key={cat.name} className="bg-white rounded-[2.5rem] p-10 border border-gray-100 neo-shadow group hover:border-tech-orange transition-all">
                    <div className="flex items-center justify-between mb-8">
                      <div className="p-4 bg-tech-blue/5 text-tech-orange rounded-2xl group-hover:scale-110 transition-transform">
                        {cat.icon}
                      </div>
                      <button className="p-2 text-gray-300 hover:text-tech-blue transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                    <h3 className="text-xl font-display font-black text-tech-blue mb-2 group-hover:text-tech-orange transition-colors">{cat.name}</h3>
                    <p className="text-xs text-gray-400 font-medium leading-relaxed mb-8 h-12 overflow-hidden line-clamp-2">
                      High-performance industrial components specialized for {cat.name.toLowerCase()} automation projects and engineering.
                    </p>
                    <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Active SKU</span>
                        <span className="text-lg font-display font-black text-tech-blue">
                          {products.filter(p => p.category === cat.name).length.toString().padStart(2, '0')}
                        </span>
                      </div>
                      <button className="text-[10px] font-black text-tech-orange tracking-widest hover:underline">VIEW PRODUCTS</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : adminActiveTab === 'ORDERS' ? (
            <>
              <header className="flex justify-between items-end mb-12">
                <div>
                  <h1 className="text-4xl font-display font-black text-tech-blue tracking-tight mb-2">ORDER MANAGEMENT</h1>
                  <p className="text-sm text-gray-500 font-medium">Track transactions and fulfillment status</p>
                </div>
                <div className="flex gap-4">
                  <button className="px-6 py-3 bg-white border border-gray-200 rounded-xl text-[10px] font-black text-tech-blue tracking-widest hover:border-tech-orange transition-all neo-shadow text-xs uppercase">EXCEL REPORT</button>
                </div>
              </header>

              <div className="bg-white rounded-[3rem] border border-gray-100 neo-shadow overflow-hidden">
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-left min-w-[1000px]">
                    <thead>
                      <tr className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase border-b border-gray-50 text-xs text-xs">
                        <th className="px-8 py-6">Reference</th>
                        <th className="px-8 py-6">Timestamp</th>
                        <th className="px-8 py-6">Customer Entity</th>
                        <th className="px-8 py-6">Fulfillment</th>
                        <th className="px-8 py-6">Remittance</th>
                        <th className="px-8 py-6">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[ 
                        { id: '#TB-ORD-01', user: 'Kabir Ahmed', date: '30 Apr, 2026', total: '৳45,000', status: 'SHIPPED', payment: 'PAID' },
                        { id: '#TB-ORD-02', user: 'Nusrat Jahan', date: '29 Apr, 2026', total: '৳2,430', status: 'PROCESSING', payment: 'PENDING' },
                        { id: '#TB-ORD-03', user: 'Tanvir Islam', date: '28 Apr, 2026', total: '৳1,850', status: 'DELIVERED', payment: 'PAID' },
                        { id: '#TB-ORD-04', user: 'Farhana Yeasmin', date: '28 Apr, 2026', total: '৳12,100', status: 'CANCELLED', payment: 'REFUNDED' },
                      ].map((order) => (
                        <tr key={order.id} className="group hover:bg-gray-50 transition-colors">
                          <td className="px-8 py-6">
                            <span className="text-xs font-black text-tech-blue">{order.id}</span>
                          </td>
                          <td className="px-8 py-6">
                            <span className="text-xs font-bold text-gray-400">{order.date}</span>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-tech-blue/5 text-tech-blue flex items-center justify-center font-black text-[10px]">{order.user.charAt(0)}</div>
                              <span className="text-xs font-bold text-tech-blue">{order.user}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <span className={`px-3 py-1 rounded-full text-[9px] font-black tracking-widest ${
                              order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 
                              order.status === 'PROCESSING' ? 'bg-blue-100 text-blue-700' :
                              order.status === 'SHIPPED' ? 'bg-indigo-100 text-indigo-700' :
                              'bg-gray-100 text-gray-500'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex flex-col">
                              <span className="text-sm font-black text-tech-blue text-xs font-black text-tech-blue">{order.total}</span>
                              <span className={`text-[9px] font-black tracking-widest ${order.payment === 'PAID' ? 'text-green-500' : 'text-amber-500'}`}>{order.payment}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <button 
                              onClick={() => setSelectedInvoice(order)}
                              className="text-[10px] font-black text-tech-orange tracking-widest hover:underline uppercase"
                            >
                              Inspect
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : adminActiveTab === 'CUSTOMERS' ? (
            <>
              <header className="flex justify-between items-end mb-12">
                <div>
                  <h1 className="text-4xl font-display font-black text-tech-blue tracking-tight mb-2">CUSTOMER DIRECTORY</h1>
                  <p className="text-sm text-gray-500 font-medium">Manage user identities and acquisition history</p>
                </div>
                <div className="flex gap-4">
                  <button className="px-8 py-4 bg-tech-blue text-white rounded-2xl font-display font-black text-[10px] tracking-widest hover:bg-tech-orange transition-all uppercase shadow-xl shadow-tech-blue/20">EXPORT DATA</button>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                <StatCard label="TOTAL IDENTITIES" value="1,284" subValue="Across 12 countries" icon={<User className="text-tech-orange" />} />
                <StatCard label="NEW SIGNUPS" value="+42" subValue="In the last 24 hours" icon={<Star className="text-blue-500" />} />
                <StatCard label="LOYALTY SCORE" value="8.4" subValue="System average" icon={<ShieldCheck className="text-green-500" />} />
              </div>

              <div className="bg-white rounded-[3rem] border border-gray-100 neo-shadow overflow-hidden">
                <div className="p-10 border-b border-gray-50 flex items-center justify-between">
                  <h3 className="text-xl font-display font-black text-tech-blue tracking-tight">VERIFIED USERS</h3>
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input type="text" placeholder="QUERY IDENTITIES..." className="bg-gray-50 border border-gray-100 rounded-xl pl-12 pr-6 py-3 text-[10px] font-black tracking-widest text-tech-blue focus:outline-none focus:border-tech-orange w-64" />
                  </div>
                </div>
                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-left min-w-[900px]">
                    <thead>
                      <tr className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase border-b border-gray-50">
                        <th className="px-8 py-6">Identity</th>
                        <th className="px-8 py-6">Communication</th>
                        <th className="px-8 py-6">Engagement</th>
                        <th className="px-8 py-6">Total Value</th>
                        <th className="px-8 py-6">Status</th>
                        <th className="px-8 py-6">Access Control</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {customers.map((customer) => (
                        <tr key={customer.email} className="group hover:bg-gray-50 transition-colors">
                          <td className="px-8 py-10">
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-2xl ${customer.isEnabled ? 'bg-tech-blue' : 'bg-gray-300'} text-white flex items-center justify-center font-black text-xs shadow-lg shadow-tech-blue/20 transition-colors`}>
                                {customer.name.charAt(0)}
                              </div>
                              <div>
                                <p className={`text-sm font-black ${customer.isEnabled ? 'text-tech-blue' : 'text-gray-400'} mb-1`}>{customer.name}</p>
                                <p className="text-[10px] font-bold text-gray-400">UID: {customer.email.split('@')[0].toUpperCase()}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-10">
                            <div className="flex flex-col gap-1">
                              <span className={`text-xs font-bold ${customer.isEnabled ? 'text-tech-blue' : 'text-gray-400'}`}>{customer.email}</span>
                              <span className={`text-[10px] font-bold ${customer.isEnabled ? 'text-tech-orange' : 'text-gray-300'}`}>{customer.mobile || 'N/A'}</span>
                              <span className="text-[10px] text-gray-400">Joined on {customer.joined}</span>
                            </div>
                          </td>
                          <td className="px-8 py-10">
                            <div className="flex flex-col">
                              <span className={`text-sm font-black ${customer.isEnabled ? 'text-tech-blue' : 'text-gray-400'} leading-none mb-1`}>{customer.totalOrders}</span>
                              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Transactions</span>
                            </div>
                          </td>
                          <td className="px-8 py-10">
                            <span className={`text-sm font-black ${customer.isEnabled ? 'text-tech-blue' : 'text-gray-400'}`}>{customer.totalValue}</span>
                          </td>
                          <td className="px-8 py-10">
                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black tracking-widest ${
                              !customer.isEnabled ? 'bg-gray-100 text-gray-400' :
                              customer.status === 'VIP' ? 'bg-tech-orange text-white' : 
                              customer.status === 'NEW' ? 'bg-blue-100 text-blue-700' : 
                              'bg-green-100 text-green-700'
                            }`}>
                              {customer.isEnabled ? customer.status : 'DISABLED'}
                            </span>
                          </td>
                          <td className="px-8 py-10">
                            <button 
                              onClick={() => toggleUserStatus(customer.email)}
                              className={`px-4 py-2 rounded-xl text-[9px] font-black tracking-widest transition-all uppercase border ${
                                customer.isEnabled 
                                  ? 'border-rose-100 bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white' 
                                  : 'border-green-100 bg-green-50 text-green-500 hover:bg-green-500 hover:text-white'
                              }`}
                            >
                              {customer.isEnabled ? 'Block User' : 'Revoke Block'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <>
              <header className="flex justify-between items-end mb-12">
                <div>
                  <h1 className="text-4xl font-display font-black text-tech-blue tracking-tight mb-2">AUTH & SECURITY</h1>
                  <p className="text-sm text-gray-500 font-medium">Manage administrative roles and system credentials</p>
                </div>
                <button 
                  onClick={() => setIsEnrollAdminOpen(true)}
                  className="px-10 py-5 bg-tech-dark text-white rounded-2xl font-display font-black text-[10px] tracking-[0.2em] shadow-2xl shadow-tech-dark/20 hover:bg-tech-orange transition-all uppercase flex items-center gap-3"
                >
                  <UserPlus className="w-4 h-4 stroke-[3]" />
                  ENROLL NEW ADMIN
                </button>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Admin Management Table */}
                <div className="lg:col-span-2 bg-white rounded-[3rem] border border-gray-100 neo-shadow overflow-hidden">
                  <div className="p-10 border-b border-gray-50">
                    <h3 className="text-xl font-display font-black text-tech-blue tracking-tight">ACTIVE ADMINISTRATORS</h3>
                  </div>
                  <div className="p-4 overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-[10px] font-black text-gray-400 tracking-[0.2em] uppercase border-b border-gray-50">
                          <th className="px-8 py-6">ID</th>
                          <th className="px-8 py-6">Credential</th>
                          <th className="px-8 py-6">Privilege Level</th>
                          <th className="px-8 py-6">Last Access</th>
                          <th className="px-8 py-6">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {admins.map(adm => (
                          <tr key={adm.id} className="group hover:bg-gray-50 transition-colors">
                            <td className="px-8 py-6 text-xs font-black text-gray-400">#00{adm.id}</td>
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-tech-dark text-white flex items-center justify-center font-black text-[10px]">{adm.username.charAt(0).toUpperCase()}</div>
                                <span className="text-xs font-black text-tech-blue">{adm.username}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <span className="text-[10px] font-black text-tech-orange tracking-widest uppercase">{adm.role}</span>
                            </td>
                            <td className="px-8 py-6 text-xs font-bold text-gray-400">{adm.lastLogin}</td>
                            <td className="px-8 py-6">
                              <span className="w-2 h-2 rounded-full bg-green-500 block animate-pulse" />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Password/Role Manager */}
                <div className="space-y-8">
                  <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 neo-shadow">
                    <h4 className="text-[10px] font-display font-black text-gray-400 tracking-[0.2em] mb-8 uppercase flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Credential Rotation
                    </h4>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Select Admin Account</label>
                        <select 
                          value={passwordUpdateForm.username}
                          onChange={(e) => setPasswordUpdateForm({ ...passwordUpdateForm, username: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3 text-xs font-bold text-tech-blue focus:outline-none"
                        >
                          {admins.map(adm => <option key={adm.id} value={adm.username}>{adm.username}</option>)}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Update Master Password</label>
                        <input 
                          type="password" 
                          placeholder="NEW ENCRYPTION KEY" 
                          value={passwordUpdateForm.newPassword}
                          onChange={(e) => setPasswordUpdateForm({ ...passwordUpdateForm, newPassword: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3 text-xs font-bold text-tech-blue focus:outline-none focus:border-tech-orange" 
                        />
                      </div>
                      <button 
                        onClick={handleUpdateAdminPassword}
                        className="w-full py-4 bg-tech-blue text-white rounded-xl text-[10px] font-black tracking-widest uppercase shadow-lg shadow-tech-blue/20 hover:bg-tech-dark transition-all"
                      >
                        Update Access Key
                      </button>
                    </div>
                  </div>

                  <div className="bg-tech-dark rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-tech-orange/20 rounded-full blur-3xl -mr-16 -mt-16" />
                    <h4 className="text-[10px] font-display font-black text-white/40 tracking-[0.2em] mb-8 uppercase">ROLE HIERARCHY</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                        <span className="text-[10px] font-black tracking-widest uppercase">Super Admin</span>
                        <span className="px-2 py-0.5 bg-tech-orange text-white text-[8px] font-black rounded uppercase">Full</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                        <span className="text-[10px] font-black tracking-widest uppercase">Moderator</span>
                        <span className="px-2 py-0.5 bg-white/20 text-white text-[8px] font-black rounded uppercase">Partial</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                        <span className="text-[10px] font-black tracking-widest uppercase">Support Clerk</span>
                        <span className="px-2 py-0.5 bg-white/20 text-white text-[8px] font-black rounded uppercase">Read-Only</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* User Security Control */}
              <div className="mt-12 bg-white rounded-[3rem] border border-gray-100 neo-shadow overflow-hidden">
                <div className="p-10 border-b border-gray-50 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-display font-black text-tech-blue tracking-tight">USER ACCESS CONTROL</h3>
                    <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase mt-1">Manage global user session permissions</p>
                  </div>
                  <button 
                    onClick={() => setAdminActiveTab('CUSTOMERS')}
                    className="px-6 py-3 bg-gray-50 text-tech-blue rounded-xl text-[10px] font-black tracking-widest hover:bg-tech-blue hover:text-white transition-all uppercase flex items-center gap-2"
                  >
                    View All Customers
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
                <div className="p-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {customers.slice(0, 6).map(user => (
                      <div key={user.email} className={`p-6 rounded-[2rem] border transition-all ${user.isEnabled ? 'bg-white border-gray-100 hover:border-tech-blue/30' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl ${user.isEnabled ? 'bg-tech-blue' : 'bg-gray-300'} text-white flex items-center justify-center font-black text-[10px]`}>
                              {user.name.charAt(0)}
                            </div>
                            <div>
                              <p className={`text-xs font-black ${user.isEnabled ? 'text-tech-blue' : 'text-gray-400'}`}>{user.name}</p>
                              <p className="text-[8px] font-bold text-gray-400 uppercase tracking-tight truncate w-32">{user.email}</p>
                              <p className="text-[8px] font-bold text-tech-orange uppercase tracking-tight">{user.mobile}</p>
                            </div>
                          </div>
                          <div className={`w-2 h-2 rounded-full ${user.isEnabled ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]'}`} />
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                          <span className={`text-[9px] font-black tracking-widest uppercase ${user.isEnabled ? 'text-green-600' : 'text-rose-600'}`}>
                            {user.isEnabled ? 'AUTHENTICATED' : 'REVOKED'}
                          </span>
                          <button 
                            onClick={() => toggleUserStatus(user.email)}
                            className={`px-4 py-2 rounded-xl text-[8px] font-black tracking-widest uppercase transition-all ${user.isEnabled ? 'text-rose-500 hover:bg-rose-50' : 'text-green-500 hover:bg-green-50'}`}
                          >
                            {user.isEnabled ? 'Disable' : 'Enable'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </main>

        {/* Enroll Admin Modal */}
        <AnimatePresence>
          {isEnrollAdminOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[300] flex items-center justify-center p-4 backdrop-blur-sm bg-tech-dark/40"
            >
              <div className="absolute inset-0" onClick={() => setIsEnrollAdminOpen(false)} />
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="relative w-full max-w-lg bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-white/10"
              >
                <div className="p-10 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-display font-black text-tech-blue tracking-tight uppercase">Enroll New Admin</h3>
                    <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase mt-1">Personnel Clearance Authorization</p>
                  </div>
                  <button onClick={() => setIsEnrollAdminOpen(false)} className="p-3 hover:bg-rose-50 hover:text-rose-500 rounded-full transition-all">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-10 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Username Identity</label>
                      <input 
                        type="text" 
                        placeholder="e.g. jdoe_sec"
                        value={newAdminForm.username}
                        onChange={(e) => setNewAdminForm({ ...newAdminForm, username: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold text-tech-blue focus:outline-none focus:border-tech-orange transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Clearance Level</label>
                      <select 
                        value={newAdminForm.role}
                        onChange={(e) => setNewAdminForm({ ...newAdminForm, role: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold text-tech-blue focus:outline-none transition-all"
                      >
                        <option value="SUPER_ADMIN">SUPER ADMIN</option>
                        <option value="MODERATOR">MODERATOR</option>
                        <option value="SUPPORT">SUPPORT CLERK</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Master Encryption Key (Password)</label>
                    <input 
                      type="password" 
                      placeholder="ENTER SECURE KEY" 
                      value={newAdminForm.password}
                      onChange={(e) => setNewAdminForm({ ...newAdminForm, password: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold text-tech-blue focus:outline-none focus:border-tech-orange transition-all" 
                    />
                  </div>

                  <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100 flex gap-4">
                    <Shield className="w-6 h-6 text-yellow-600 shrink-0" />
                    <p className="text-[10px] font-bold text-yellow-800 leading-relaxed uppercase tracking-wider">
                      Attention: By enrolling this admin, you grant them access to management protocols. Ensure personnel identity is verified.
                    </p>
                  </div>

                  <button 
                    onClick={handleEnrollAdmin}
                    className="w-full py-6 bg-tech-dark text-white rounded-2xl font-display font-black text-[10px] tracking-[0.3em] shadow-2xl shadow-tech-dark/20 hover:bg-tech-orange transition-all uppercase"
                  >
                    Confirm Security Enrollment
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-tech-orange selection:text-white">
      {/* Auth Portal Modal */}
      <AnimatePresence>
        {isAuthPortalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 backdrop-blur-md bg-tech-blue/20"
          >
            <div className="absolute inset-0" onClick={() => setIsAuthPortalOpen(false)} />
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100"
            >
              <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                <h3 className="text-xl font-display font-black text-tech-blue tracking-tight uppercase">Security Gateway</h3>
                <button 
                  onClick={() => setIsAuthPortalOpen(false)}
                  className="p-2 hover:bg-tech-orange hover:text-white rounded-full transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8">
                <div className="flex bg-gray-100 p-1 rounded-2xl mb-8">
                  <button 
                    onClick={() => setAuthPortalTab('USER')}
                    className={`flex-1 py-3 text-[10px] font-black tracking-[0.2em] rounded-xl transition-all uppercase ${authPortalTab === 'USER' ? 'bg-white text-tech-blue shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    User Login
                  </button>
                  <button 
                    onClick={() => setAuthPortalTab('ADMIN')}
                    className={`flex-1 py-3 text-[10px] font-black tracking-[0.2em] rounded-xl transition-all uppercase ${authPortalTab === 'ADMIN' ? 'bg-tech-dark text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    Admin Access
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {authPortalTab === 'USER' ? (
                    <motion.div 
                      key="user-auth"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-6"
                    >
                      <div className="space-y-4">
                        <div className="flex bg-gray-50 p-1 rounded-xl">
                          <button 
                            onClick={() => setActiveTab('login')}
                            className={`flex-1 py-2.5 text-[9px] font-black tracking-widest rounded-lg transition-all uppercase ${activeTab === 'login' ? 'bg-tech-blue text-white shadow-md' : 'text-gray-400'}`}
                          >
                            Sign In
                          </button>
                          <button 
                            onClick={() => setActiveTab('register')}
                            className={`flex-1 py-2.5 text-[9px] font-black tracking-widest rounded-lg transition-all uppercase ${activeTab === 'register' ? 'bg-tech-blue text-white shadow-md' : 'text-gray-400'}`}
                          >
                            Register
                          </button>
                        </div>

                        <div className="space-y-4">
                          <div className="relative">
                            <Mail className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input 
                              type="email" 
                              placeholder="EMAIL IDENTITY" 
                              value={userCredentials.email}
                              onChange={(e) => setUserCredentials({ ...userCredentials, email: e.target.value })}
                              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-tech-blue focus:outline-none focus:border-tech-orange transition-all"
                            />
                          </div>
                          <div className="relative">
                            <Lock className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input 
                              type="password" 
                              placeholder="ACCESS KEY" 
                              value={userCredentials.password}
                              onChange={(e) => setUserCredentials({ ...userCredentials, password: e.target.value })}
                              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-tech-blue focus:outline-none focus:border-tech-orange transition-all"
                            />
                          </div>
                          {activeTab === 'register' && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="relative"
                            >
                              <Smartphone className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                              <input 
                                type="tel" 
                                placeholder="MOBILE NUMBER" 
                                value={userCredentials.mobile}
                                onChange={(e) => setUserCredentials({ ...userCredentials, mobile: e.target.value })}
                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-tech-blue focus:outline-none focus:border-tech-orange transition-all"
                              />
                            </motion.div>
                          )}
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          if (activeTab === 'login') handleUserLogin();
                          else handleUserRegister();
                        }}
                        className="w-full py-5 bg-tech-blue text-white rounded-2xl font-display font-black text-[10px] tracking-[0.3em] shadow-xl shadow-tech-blue/20 hover:brightness-110 active:scale-[0.98] transition-all uppercase"
                      >
                        {activeTab === 'login' ? 'Initiate Session' : 'Create Identity'}
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="admin-auth"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="bg-tech-dark/5 p-6 rounded-2xl border border-tech-dark/10 flex items-center gap-4 mb-2">
                        <ShieldCheck className="w-8 h-8 text-tech-orange" />
                        <div>
                          <p className="text-[10px] font-black text-tech-dark/40 uppercase tracking-widest">Security Level</p>
                          <p className="text-sm font-display font-black text-tech-dark">ADMINISTRATOR OS</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="relative">
                          <User className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input 
                            type="text" 
                            placeholder="ADMIN USERNAME" 
                            value={adminUser}
                            onChange={(e) => setAdminUser(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-tech-blue focus:outline-none focus:border-tech-orange transition-all"
                          />
                        </div>
                        <div className="relative">
                          <Lock className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input 
                            type="password" 
                            placeholder="ENCRYPTION KEY" 
                            value={adminPass}
                            onChange={(e) => setAdminPass(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-tech-blue focus:outline-none focus:border-tech-orange transition-all"
                          />
                        </div>
                      </div>

                      <button 
                        onClick={handleAdminLogin}
                        className="w-full py-5 bg-tech-dark text-white rounded-2xl font-display font-black text-[10px] tracking-[0.3em] shadow-xl shadow-tech-dark/20 hover:bg-tech-orange active:scale-[0.98] transition-all uppercase"
                      >
                        Authorize Access
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <p className="mt-8 text-center text-[9px] font-black text-gray-300 uppercase tracking-widest">
                  Secure End-to-End Encryption Active
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          >
            <div className="absolute inset-0 bg-tech-blue/90 backdrop-blur-sm" onClick={() => handleProductSelect(null)} />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-5xl bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => handleProductSelect(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-gray-100 rounded-full hover:bg-tech-orange hover:text-white transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Gallery Section */}
              <div className="md:w-1/2 p-8 md:p-12 bg-gray-50 flex flex-col gap-6">
                <div className="aspect-square bg-white rounded-[2rem] p-8 border border-gray-100 neo-shadow flex items-center justify-center overflow-hidden relative group">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={activeImageIndex}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      src={selectedProduct.images?.[activeImageIndex] || selectedProduct.image} 
                      alt={selectedProduct.name}
                      className="max-w-full max-h-full object-contain mix-blend-multiply"
                    />
                  </AnimatePresence>
                  
                  {(selectedProduct.images?.length || 0) > 1 && (
                    <>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIndex(prev => (prev - 1 + (selectedProduct.images?.length || 0)) % (selectedProduct.images?.length || 0));
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-tech-orange hover:text-white"
                      >
                        <ChevronRight className="w-5 h-5 rotate-180" />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIndex(prev => (prev + 1) % (selectedProduct.images?.length || 0));
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-tech-orange hover:text-white"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                  {(selectedProduct.images || [selectedProduct.image]).map((img, i) => (
                    <button 
                      key={i}
                      onClick={() => setActiveImageIndex(i)}
                      className={`flex-shrink-0 w-20 h-20 bg-white rounded-xl border-2 transition-all overflow-hidden ${activeImageIndex === i ? 'border-tech-orange p-1 ring-4 ring-tech-orange/10' : 'border-gray-100 p-2 hover:border-gray-300'}`}
                    >
                      <img src={img} alt="Thumb" className="w-full h-full object-contain mix-blend-multiply" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Info Section */}
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-tech-blue/5 rounded-full text-[10px] font-black tracking-widest text-tech-blue uppercase mb-4">
                    {selectedProduct.category}
                  </span>
                  <h2 className="text-3xl font-display font-black text-tech-blue leading-tight mb-4">
                    {selectedProduct.name}
                  </h2>
                  <div className="flex items-center gap-1 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < selectedProduct.rating ? 'fill-tech-orange text-tech-orange' : 'text-gray-200'}`} 
                      />
                    ))}
                    <span className="text-xs font-bold text-gray-400 ml-2">(24 Reviews)</span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed mb-8">
                    Premium industrial grade component compatible with major development ecosystems. Tested for high-performance and reliable long-term operations in critical projects.
                  </p>

                  <div className="mb-10">
                    <h4 className="text-[10px] font-black text-tech-blue tracking-[0.2em] uppercase mb-5 opacity-40 border-b border-gray-100 pb-2">Technical Specifications</h4>
                    <div className="grid grid-cols-2 gap-y-5 gap-x-8">
                      {Object.entries(selectedProduct.specs).map(([key, value]) => (
                        <div key={key} className="flex flex-col group/spec">
                          <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider mb-1 group-hover/spec:text-tech-orange transition-colors">{key}</span>
                          <span className="text-xs font-bold text-tech-blue leading-tight">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-4xl font-display font-black text-tech-blue mb-10">
                    ৳{selectedProduct.price.toLocaleString()}
                  </div>
                </div>

                <div className="mt-auto space-y-4">
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleAddToCart(selectedProduct)}
                      className="flex-grow py-5 bg-tech-blue text-white rounded-2xl font-display font-black text-xs tracking-widest hover:bg-tech-orange transition-all shadow-xl shadow-tech-blue/20 flex items-center justify-center gap-3 uppercase active:scale-[0.98]"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      ADD TO CART
                    </button>
                    <div className="relative group/share">
                      <button className="h-full px-5 bg-gray-100 text-tech-blue rounded-2xl hover:bg-gray-200 transition-all active:scale-[0.95]">
                        <Share2 className="w-5 h-5" />
                      </button>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 bg-white rounded-2xl shadow-2xl p-2 flex gap-2 opacity-0 invisible group-hover/share:opacity-100 group-hover/share:visible transition-all duration-300 scale-90 group-hover/share:scale-100 border border-gray-100 z-50 ring-4 ring-tech-blue/5">
                        <button className="p-3 hover:bg-blue-50 text-[#1877F2] rounded-xl transition-colors"><Facebook className="w-5 h-5" /></button>
                        <button className="p-3 hover:bg-blue-50 text-[#1DA1F2] rounded-xl transition-colors"><Twitter className="w-5 h-5" /></button>
                        <button className="p-3 hover:bg-blue-50 text-[#0A66C2] rounded-xl transition-colors"><Linkedin className="w-5 h-5" /></button>
                      </div>
                    </div>
                    <button className="p-5 bg-gray-100 text-tech-blue rounded-2xl hover:bg-gray-200 transition-all active:scale-[0.95]">
                      <Star className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-[10px] text-center font-bold text-gray-400 tracking-widest uppercase">
                    SKU: TB-PRO-{selectedProduct.id.toString().padStart(4, '0')} | FAST BD SHIPPING
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Top Header */}
      <header className="bg-tech-dark text-white sticky top-0 z-50 border-b border-white/5">
        <div className="max-w-[1800px] mx-auto px-4 md:px-8 xl:px-12 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="relative">
                <div className="absolute -inset-2 bg-tech-blue rounded-full border-2 border-[#12B0A6]/20 group-hover:border-[#12B0A6]/50 transition-all duration-500" />
                <img 
                  src={IMAGES.logo} 
                  alt="Tech Bridge Logo" 
                  className="h-12 w-12 relative z-10 rounded-full bg-white object-contain p-2 shadow-xl" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-display font-black tracking-tighter text-white leading-none">TECH</span>
                <span className="text-[10px] font-display font-bold tracking-[0.4em] text-tech-orange leading-none mt-1">BRIDGE</span>
              </div>
            </div>
            
            <nav className="hidden xl:flex items-center gap-1">
              <NavLink 
                label="HOME" 
                active={activeView === 'STORE'} 
                icon={<Home className="w-4 h-4" />} 
                onClick={() => setActiveView('STORE')}
              />
              <NavLink 
                label="CART" 
                active={activeView === 'CART'} 
                icon={
                  <div className="relative">
                    <ShoppingCart className="w-4 h-4" />
                    {cartItems.length > 0 && (
                      <span className="absolute -top-2 -right-2 bg-tech-orange text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-tech-dark">
                        {cartItems.reduce((s, i) => s + i.quantity, 0)}
                      </span>
                    )}
                  </div>
                } 
                onClick={() => setActiveView('CART')}
              />
              <NavLink 
                label="CHECKOUT" 
                icon={<CreditCard className="w-4 h-4" />} 
                onClick={() => setActiveView('CART')}
              />
              <NavLink 
                label={currentUser ? "MY ACCOUNT" : "SIGN IN"}
                active={activeView === 'ACCOUNT' || isAuthPortalOpen}
                icon={<User className="w-4 h-4" />} 
                onClick={() => {
                  if (currentUser) {
                    setActiveView('ACCOUNT');
                  } else {
                    setIsAuthPortalOpen(true);
                  }
                }}
              />
              <NavLink label="ABOUT" icon={<Info className="w-4 h-4" />} />
            </nav>
          </div>

          {/* Search Bar - ~30% Width */}
          <div className="hidden lg:flex flex-1 max-w-[30%] mx-8 relative group">
            <div className="absolute inset-0 bg-white/5 rounded-2xl group-focus-within:bg-white/10 transition-all duration-300" />
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-tech-orange transition-colors" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-transparent border border-white/10 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-tech-orange/50 transition-all duration-300 font-medium"
            />
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm">
            {/* Cart Indicator */}
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-2 bg-tech-orange/10 rounded-xl group-hover:bg-tech-orange/20 transition-all opacity-0 group-hover:opacity-100" />
              <div className="flex items-center gap-3 relative z-10 px-3 py-2">
                <div className="relative">
                  <ShoppingCart className="w-5 h-5 text-white group-hover:text-tech-orange transition-colors" />
                  {cartItems.length > 0 && (
                    <motion.span 
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      key={cartItems.length}
                      className="absolute -top-2 -right-2 bg-tech-orange text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-lg ring-2 ring-tech-dark"
                    >
                      {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                    </motion.span>
                  )}
                </div>
                <div className="flex flex-col items-start leading-none gap-1">
                  <span className="text-[10px] text-white/40 font-bold tracking-widest uppercase">My Cart</span>
                  <span className="text-white font-display font-medium text-[11px]">
                    ৳{cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="h-8 w-px bg-white/10" />
            
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-white/40 font-bold tracking-widest uppercase">Direct Contact</span>
              <div className="flex items-center gap-2 group cursor-pointer">
                <PhoneCall className="w-3.5 h-3.5 text-tech-orange" />
                <span className="font-display font-bold text-white group-hover:text-tech-orange transition-colors">+880 1720-037200</span>
              </div>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-white/40 font-bold tracking-widest uppercase mb-1">Quick Payment</span>
              <div className="flex items-center gap-3">
                <img src="https://payment-logos.s3.amazonaws.com/bkash.png" alt="bKash" className="h-5 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100" onError={(e) => e.currentTarget.src = 'https://placehold.co/40x24/D81B60/white?text=bK'} />
                <img src="https://payment-logos.s3.amazonaws.com/nagad.png" alt="Nagad" className="h-5 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100" onError={(e) => e.currentTarget.src = 'https://placehold.co/40x24/F44336/white?text=Na'} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto p-4 md:p-8 xl:p-12 min-h-[60vh]">
        <AnimatePresence mode="wait">
          {activeView === 'STORE' ? (
            <motion.div 
              key="store"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-12 gap-8 lg:gap-10"
            >
              {/* Left Sidebar */}
              <aside className="col-span-12 lg:col-span-3 xl:col-span-2 space-y-10">
                <div className="bg-tech-blue rounded-2xl overflow-hidden neo-shadow border border-white/5">
                  <div className="p-5 bg-tech-dark text-white font-display font-bold text-xs tracking-[0.2em] flex items-center gap-3 border-b border-white/5">
                    <Menu className="w-4 h-4 text-tech-orange" />
                    CATEGORIES
                  </div>
                  <div className="p-3 space-y-1 max-h-[500px] overflow-y-auto custom-scrollbar">
                    {categories.map((cat) => (
                      <button
                        key={cat.name}
                        onClick={() => {
                          if (cat.name === 'All products') {
                            setSelectedCategory(null);
                          } else {
                            setSelectedCategory(selectedCategory === cat.name ? null : cat.name);
                          }
                          setCurrentPage(1);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all text-xs group font-medium ${
                          (selectedCategory === cat.name || (cat.name === 'All products' && !selectedCategory))
                          ? 'bg-tech-orange text-white' 
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span className={`p-2 rounded-lg transition-transform ${
                            (selectedCategory === cat.name || (cat.name === 'All products' && !selectedCategory)) 
                            ? 'bg-white/20 text-white' 
                            : 'bg-white/5 text-tech-orange group-hover:scale-110'
                          }`}>
                            {cat.icon}
                          </span>
                          {cat.name}
                        </div>
                        <ChevronRight className={`w-4 h-4 transition-all ${
                          (selectedCategory === cat.name || (cat.name === 'All products' && !selectedCategory)) 
                          ? 'opacity-100 translate-x-1' 
                          : 'opacity-20 group-hover:opacity-100 group-hover:translate-x-1'
                        }`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Filtering Modules */}
                <div className="space-y-6">
                  {/* Price Range Filter */}
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 neo-shadow">
                    <h4 className="text-[10px] font-display font-black text-tech-blue tracking-[0.2em] mb-6 uppercase">
                      Price Range
                    </h4>
                    <div className="space-y-4">
                      <input 
                        type="range" 
                        min="0" 
                        max="50000" 
                        step="500"
                        value={priceRange[1]}
                        onChange={(e) => {
                          setPriceRange([0, parseInt(e.target.value)]);
                          setCurrentPage(1);
                        }}
                        className="w-full accent-tech-orange"
                      />
                      <div className="flex items-center justify-between text-[10px] font-black text-tech-blue">
                        <span>৳0</span>
                        <span className="bg-tech-orange text-white px-2 py-1 rounded">৳{priceRange[1].toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Availability Filter */}
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 neo-shadow">
                    <h4 className="text-[10px] font-display font-black text-tech-blue tracking-[0.2em] mb-6 uppercase">
                      Availability
                    </h4>
                    <label className="flex items-center gap-3 group cursor-pointer">
                      <div className="relative">
                        <input 
                          type="checkbox" 
                          checked={onlyInStock}
                          onChange={(e) => {
                            setOnlyInStock(e.target.checked);
                            setCurrentPage(1);
                          }}
                          className="sr-only"
                        />
                        <div className={`w-10 h-5 rounded-full transition-colors ${onlyInStock ? 'bg-tech-orange' : 'bg-gray-200'}`} />
                        <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${onlyInStock ? 'translate-x-5' : 'translate-x-0'}`} />
                      </div>
                      <span className="text-xs font-bold text-gray-500 group-hover:text-tech-blue">
                        In Stock Only
                      </span>
                    </label>
                  </div>
                </div>

                {/* Payment & Security Module */}
                <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 space-y-8">
                  <div className="space-y-5">
                    <h4 className="text-[10px] font-display font-black text-tech-blue tracking-[0.2em] flex items-center gap-2 opacity-60">
                      <Lock className="w-3.5 h-3.5 text-tech-orange" />
                      TRUSTED PAYMENTS
                    </h4>
                    
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-10 bg-white shadow-sm border border-gray-100 rounded-lg flex items-center justify-center p-2 hover:border-tech-orange/30 transition-colors cursor-help">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="max-h-full grayscale hover:grayscale-0" />
                      </div>
                      <div className="h-10 bg-white shadow-sm border border-gray-100 rounded-lg flex items-center justify-center p-2 hover:border-tech-orange/30 transition-colors cursor-help">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="max-h-full grayscale hover:grayscale-0" />
                      </div>
                      <div className="h-10 bg-white shadow-sm border border-gray-100 rounded-lg flex items-center justify-center p-2 hover:border-tech-orange/30 transition-colors cursor-help">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="max-h-full grayscale hover:grayscale-0" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200 flex items-center gap-4">
                    <div className="relative">
                      <div className="absolute -inset-1 bg-tech-blue/10 rounded-full animate-pulse" />
                      <div className="w-12 h-12 rounded-full bg-tech-blue flex items-center justify-center relative z-10 border-2 border-white">
                        <ShieldCheck className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-tech-blue/40 tracking-widest uppercase">Verified by</p>
                      <p className="text-xs font-display font-black text-tech-blue leading-tight">TechBridge <span className="text-tech-orange">PRO</span></p>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main Product Grid */}
              <section className="col-span-12 lg:col-span-9 xl:col-span-10">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-1 h-8 bg-tech-orange rounded-full" />
                    <h2 className="text-3xl font-display font-black text-tech-blue tracking-tight">
                      LATEST RELEASES
                    </h2>
                  </div>
                  <div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
                    <button className="px-5 py-2.5 text-[10px] font-black tracking-widest text-gray-400 hover:text-gray-600 transition-colors uppercase">Popular</button>
                    <button className="px-6 py-2.5 text-[10px] font-black tracking-widest bg-white text-tech-blue rounded-lg shadow-sm border border-gray-100 uppercase">New Arrival</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
                  {currentProducts.map((product) => (
                    <motion.div 
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => handleProductSelect(product)}
                      className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 neo-shadow flex flex-col h-full hover:border-tech-orange/20 transition-all cursor-pointer"
                    >
                      <div className="relative aspect-square overflow-hidden bg-gray-50/50 p-6">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-125"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-6 left-6 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[9px] font-black tracking-widest text-tech-blue border border-tech-blue/5 shadow-sm">
                          {product.category.toUpperCase()}
                        </div>
                        
                        {/* Quick View Button - Implicit Indicator */}
                        <div className="absolute inset-0 bg-tech-blue/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="bg-white text-tech-blue p-4 rounded-full shadow-2xl scale-50 group-hover:scale-100 transition-all duration-500">
                            <Search className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-8 flex flex-col flex-grow">
                        <div className="flex items-center gap-1.5 mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3.5 h-3.5 ${i < product.rating ? 'fill-tech-orange text-tech-orange' : 'text-gray-200'}`} 
                            />
                          ))}
                        </div>
                        <h3 className="font-display font-bold text-lg text-tech-blue group-hover:text-tech-orange transition-colors mb-6 leading-tight">
                          {product.name}
                        </h3>
                        <div className="mt-auto flex items-center justify-between gap-3">
                          <span className="font-display text-2xl font-black text-tech-blue whitespace-nowrap">
                            ৳{product.price.toLocaleString()}
                          </span>
                          <div className="flex items-center gap-2 flex-grow">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddToCart(product);
                              }}
                              className="flex-grow py-3.5 bg-tech-blue text-white rounded-2xl text-[10px] font-black tracking-[0.15em] hover:bg-tech-orange transition-all flex items-center justify-center gap-2 group/btn shadow-xl shadow-tech-blue/10 active:scale-[0.95] uppercase"
                            >
                              <ShoppingCart className="w-4 h-4" />
                              Add to Cart
                            </button>
                            <div className="relative group/mini-share">
                              <button 
                                onClick={(e) => e.stopPropagation()}
                                className="p-3.5 bg-gray-100 text-tech-blue rounded-2xl hover:bg-gray-200 transition-all active:scale-[0.95]"
                              >
                                <Share2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Pagination Controls */}
                <div className="mt-16 flex items-center justify-center gap-4">
                  <button 
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all uppercase ${
                      currentPage === 1 
                      ? 'bg-gray-100 text-gray-300 cursor-not-allowed' 
                      : 'bg-white border border-gray-100 text-tech-blue hover:border-tech-orange hover:text-tech-orange neo-shadow'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                    Previous
                  </button>

                  <div className="flex items-center gap-2">
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-10 h-10 rounded-xl text-[10px] font-black transition-all ${
                          currentPage === i + 1
                          ? 'bg-tech-orange text-white shadow-lg shadow-tech-orange/20'
                          : 'bg-white text-tech-blue border border-gray-100 hover:border-tech-blue/30'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>

                  <button 
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black tracking-widest transition-all uppercase ${
                      currentPage === totalPages 
                      ? 'bg-gray-100 text-gray-300 cursor-not-allowed' 
                      : 'bg-white border border-gray-100 text-tech-blue hover:border-tech-orange hover:text-tech-orange neo-shadow'
                    }`}
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </section>

              {/* Right Sidebar - Auth Portal removed */}
              <aside className="hidden col-span-12 lg:col-span-12 xl:col-span-3 space-y-10">
                {/* Auth portals moved to header sign-in */}
              </aside>
            </motion.div>
          ) : activeView === 'ACCOUNT' ? (
            <motion.div 
              key="account-ui"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto"
            >
              {!currentUser ? (
                <div className="bg-white rounded-[3rem] p-24 text-center border-2 border-dashed border-gray-200 flex flex-col items-center">
                  <div className="w-20 h-20 bg-tech-blue/5 rounded-full flex items-center justify-center mb-8">
                    <User className="w-10 h-10 text-tech-blue" />
                  </div>
                  <h2 className="text-3xl font-display font-black text-tech-blue tracking-tighter uppercase mb-4">Authorized Access Required</h2>
                  <p className="text-gray-400 font-medium tracking-widest mb-8 text-xs uppercase text-center">Please initiate a session via the Sign In portal in the header</p>
                  <div className="flex gap-4">
                    <button onClick={() => setIsAuthPortalOpen(true)} className="px-10 py-5 bg-tech-blue text-white rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase shadow-lg shadow-tech-blue/20">Sign In Now</button>
                    <button onClick={() => setActiveView('STORE')} className="px-10 py-5 bg-gray-100 text-tech-blue rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase">Return to Store</button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Account Sidebar */}
                  <aside className="w-full md:w-80 space-y-6">
                    <div className="bg-tech-blue rounded-[2.5rem] p-8 text-white neo-shadow border border-white/5 overflow-hidden relative">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-tech-orange/10 rounded-full blur-3xl -mr-16 -mt-16" />
                      <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-4 ring-4 ring-white/5">
                          <User className="w-10 h-10 text-tech-orange" />
                        </div>
                        <h3 className="text-lg font-display font-black uppercase tracking-tight">
                          {currentUser.name}
                        </h3>
                        <p className="text-[10px] font-black text-white/40 tracking-[0.2em] mb-6">
                          SINCE {currentUser.joined}
                        </p>
                        
                        <div className="w-full pt-6 border-t border-white/10 flex justify-around">
                          <div className="text-center">
                            <p className="text-xl font-display font-black text-tech-orange">{userOrders.length}</p>
                            <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Orders</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xl font-display font-black text-white">0</p>
                            <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Returns</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-3xl p-4 border border-gray-100 neo-shadow space-y-1">
                      <button 
                        onClick={() => setAccountActiveTab('ORDERS')}
                        className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-black tracking-widest uppercase transition-all ${accountActiveTab === 'ORDERS' ? 'bg-tech-blue text-white' : 'text-gray-400 hover:text-tech-blue hover:bg-gray-50'}`}
                      >
                        <Package className="w-4 h-4" />
                        Order History
                      </button>
                      <button 
                        onClick={() => setAccountActiveTab('PROFILE')}
                        className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-[10px] font-black tracking-widest uppercase transition-all ${accountActiveTab === 'PROFILE' ? 'bg-tech-blue text-white' : 'text-gray-400 hover:text-tech-blue hover:bg-gray-50'}`}
                      >
                        <User className="w-4 h-4" />
                        Profile Settings
                      </button>
                      <button className="w-full flex items-center gap-4 px-5 py-4 text-gray-400 hover:text-tech-blue hover:bg-gray-50 rounded-2xl text-[10px] font-black tracking-widest uppercase transition-all">
                        <ShieldCheck className="w-4 h-4" />
                        Security Logs
                      </button>
                      <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 px-5 py-4 text-rose-500 hover:bg-rose-50 rounded-2xl text-[10px] font-black tracking-widest uppercase transition-all mt-4 border-t border-gray-100"
                      >
                        <LogOut className="w-4 h-4" />
                        Terminate Session
                      </button>
                    </div>
                  </aside>

                  {/* Main Content */}
                  <div className="flex-grow space-y-8">
                    <div className="flex items-center justify-between">
                      <h2 className="text-3xl font-display font-black text-tech-blue tracking-tighter uppercase mb-0">
                        {accountActiveTab === 'ORDERS' ? 'Order History' : 'Profile Intelligence'}
                      </h2>
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[10px] font-black text-tech-blue/40 uppercase tracking-widest">Protocol Active</span>
                      </div>
                    </div>

                    {accountActiveTab === 'ORDERS' ? (
                      userOrders.length === 0 ? (
                        <div className="bg-white rounded-[3rem] p-24 text-center border-2 border-dashed border-gray-200 flex flex-col items-center">
                          <Package className="w-16 h-16 text-gray-200 mb-8" />
                          <p className="text-gray-400 font-bold uppercase tracking-widest mb-4">No Orders Detected</p>
                          <p className="text-gray-300 text-[10px] font-medium tracking-widest mb-8">Deploy your first order to see historical data</p>
                          <button onClick={() => setActiveView('STORE')} className="px-8 py-4 bg-tech-blue text-white rounded-xl text-[10px] font-black tracking-widest uppercase">Visit Store</button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {userOrders.map((order) => (
                            <div key={order.id} className="bg-white rounded-[2.5rem] border border-gray-100 neo-shadow overflow-hidden group">
                              <div className="p-8 flex flex-wrap items-center justify-between gap-6 border-b border-gray-50 bg-gray-50/30">
                                <div className="space-y-1">
                                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Protocol ID</p>
                                  <p className="text-sm font-display font-black text-tech-blue tracking-tight">{order.id}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Deployment Date</p>
                                  <p className="text-sm font-display font-black text-tech-blue tracking-tight">{order.date}</p>
                                </div>
                                <div className="space-y-1">
                                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Financial Total</p>
                                  <p className="text-sm font-display font-black text-tech-blue tracking-tight">৳{order.total.toLocaleString()}</p>
                                </div>
                                <div className="px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-[10px] font-black tracking-[0.2em] border border-green-100">
                                  {order.status}
                                </div>
                              </div>
                              
                              <div className="p-8 space-y-4">
                                <p className="text-[9px] font-black text-tech-blue/40 uppercase tracking-widest mb-4">Component Breakdown</p>
                                {order.items.map((item: any, idx: number) => (
                                  <div key={idx} className="flex items-center justify-between text-xs font-bold text-tech-blue">
                                    <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 bg-gray-50 rounded-lg p-1.5 flex items-center justify-center shrink-0">
                                        <img src={item.product.image} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                                      </div>
                                      <span>{item.product.name} <span className="text-gray-400 ml-2">x{item.quantity}</span></span>
                                    </div>
                                    <span>৳{(item.product.price * item.quantity).toLocaleString()}</span>
                                  </div>
                                ))}
                                
                                <div className="pt-6 mt-6 border-t border-gray-100 flex justify-between items-center">
                                  <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {order.email}</span>
                                    <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {order.mobile}</span>
                                  </div>
                                  <button 
                                    onClick={() => {
                                      setSelectedInvoice({
                                        id: order.id,
                                        date: order.date,
                                        orderId: order.id,
                                        customer: { name: 'Customer', email: order.email, mobile: order.mobile },
                                        items: order.items.map((i: any) => ({
                                          name: i.product.name,
                                          price: i.product.price,
                                          quantity: i.quantity
                                        }))
                                      });
                                    }}
                                    className="flex items-center gap-2 px-6 py-2.5 bg-gray-100 text-tech-blue rounded-xl text-[10px] font-black tracking-widest hover:bg-tech-blue hover:text-white transition-all uppercase"
                                  >
                                    <FileText className="w-4 h-4" />
                                    Extract Invoice
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )
                    ) : (
                      <div className="bg-white rounded-[2.5rem] p-12 border border-gray-100 neo-shadow space-y-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Engineer Name</label>
                            <input 
                              disabled 
                              type="text" 
                              value={currentUser.name} 
                              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-black text-tech-blue cursor-not-allowed" 
                            />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Primary Identity (Email)</label>
                            <input 
                              disabled 
                              type="email" 
                              value={currentUser.email} 
                              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-black text-tech-blue cursor-not-allowed" 
                            />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Mobile Link</label>
                            <input 
                              disabled
                              type="text" 
                              value={currentUser.mobile} 
                              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-black text-tech-blue cursor-not-allowed" 
                            />
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Account Encryption</label>
                            <button className="w-full bg-tech-blue/5 border border-tech-blue/10 rounded-2xl px-6 py-4 text-left text-[10px] font-black text-tech-blue uppercase tracking-widest hover:bg-tech-blue/10 transition-all">
                              Rotate Access Key (Password)
                            </button>
                          </div>
                        </div>

                        <div className="pt-10 border-t border-gray-50 flex justify-end">
                          <button className="px-10 py-5 bg-tech-blue text-white rounded-2xl font-display font-black text-[10px] tracking-[0.2em] shadow-xl shadow-tech-blue/20 hover:brightness-110 transition-all uppercase">
                            Push Schema Changes
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="cart-ui"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-6xl mx-auto"
            >
              {isOrderSuccess ? (
                <div className="bg-white rounded-[3rem] p-16 text-center neo-shadow border border-gray-100">
                  <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-10 ring-8 ring-green-50/50">
                    <ShieldCheck className="w-12 h-12" />
                  </div>
                  <h2 className="text-4xl font-display font-black text-tech-blue mb-6 uppercase tracking-tighter">ORDER DEPLOED</h2>
                  <p className="text-gray-500 max-w-lg mx-auto leading-relaxed mb-10 text-sm font-medium">
                    A confirmation email has been dispatched to <span className="font-bold text-tech-blue">{checkoutForm.email}</span>. Your components are being prepared for dispatch.
                  </p>
                  <button 
                    onClick={() => {
                      setIsOrderSuccess(false);
                      setActiveView('STORE');
                      setCartItems([]);
                      setCheckoutForm({ email: '', mobile: '' });
                    }}
                    className="px-12 py-5 bg-tech-blue text-white rounded-2xl font-display font-black text-xs tracking-[0.3em] hover:bg-tech-orange transition-all shadow-2xl shadow-tech-blue/20 uppercase"
                  >
                    RETURN TO WAREHOUSE
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-8 space-y-6">
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-4xl font-display font-black text-tech-blue tracking-tighter uppercase mb-0">MY CART</h2>
                      <p className="text-[10px] font-black text-tech-orange bg-tech-orange/10 px-4 py-2 rounded-full tracking-widest uppercase">
                        {cartItems.length} SESSIONS ACTIVE
                      </p>
                    </div>

                    {cartItems.length === 0 ? (
                      <div className="bg-white rounded-[3rem] p-24 text-center border-2 border-dashed border-gray-200 flex flex-col items-center">
                        <ShoppingCart className="w-16 h-16 text-gray-200 mb-8" />
                        <p className="text-gray-400 font-bold uppercase tracking-widest mb-8">System Storage Empty</p>
                        <button onClick={() => setActiveView('STORE')} className="px-8 py-4 bg-tech-blue text-white rounded-xl text-[10px] font-black tracking-widest uppercase">Browse Components</button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {cartItems.map((item) => (
                          <motion.div 
                            layout
                            key={item.product.id}
                            className="bg-white rounded-[2.5rem] p-6 border border-gray-100 neo-shadow flex items-center gap-8 group"
                          >
                            <div className="w-24 h-24 bg-gray-50 rounded-2xl p-4 flex items-center justify-center shrink-0 overflow-hidden">
                              <img src={item.product.image} alt="" className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform" />
                            </div>
                            <div className="flex-grow">
                              <h3 className="text-lg font-display font-black text-tech-blue">{item.product.name}</h3>
                              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">UNIT: ৳{item.product.price.toLocaleString()}</p>
                            </div>
                            <div className="flex items-center bg-gray-100 rounded-xl p-1 gap-2">
                              <button onClick={() => updateQuantity(item.product.id, -1)} className="w-8 h-8 flex items-center justify-center text-tech-blue hover:text-tech-orange font-bold">-</button>
                              <span className="w-6 text-center text-xs font-black text-tech-blue">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.product.id, 1)} className="w-8 h-8 flex items-center justify-center text-tech-blue hover:text-tech-orange font-bold">+</button>
                            </div>
                            <div className="w-24 text-right">
                              <p className="text-lg font-display font-black text-tech-blue">৳{(item.product.price * item.quantity).toLocaleString()}</p>
                            </div>
                            <button onClick={() => removeFromCart(item.product.id)} className="p-2 hover:text-rose-500 transition-colors">
                              <X className="w-5 h-5" />
                            </button>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-4">
                    <div className="bg-tech-blue rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-tech-orange/20 rounded-full blur-3xl -mr-16 -mt-16" />
                      <h3 className="text-xs font-black tracking-[0.3em] uppercase mb-10 border-b border-white/10 pb-6">Summary</h3>
                      
                      <div className="space-y-4 mb-10">
                        <div className="flex justify-between text-xs font-medium text-white/50">
                          <span>SUBTOTAL</span>
                          <span className="text-white">৳{cartTotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                          <span className="text-[10px] font-black tracking-widest uppercase">INVESTMENT</span>
                          <span className="text-2xl font-display font-black text-tech-orange">৳{cartTotal.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="space-y-4 mb-10">
                        <div className="space-y-1.5">
                          <label className="text-[9px] font-black text-white/30 tracking-widest uppercase ml-2">Email Address</label>
                          <input 
                            type="email" 
                            placeholder="engineer@domain.com"
                            value={checkoutForm.email}
                            onChange={(e) => setCheckoutForm({...checkoutForm, email: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold focus:border-tech-orange transition-all outline-none" 
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] font-black text-white/30 tracking-widest uppercase ml-2">Mobile Number</label>
                          <input 
                            type="tel" 
                            placeholder="+880 1XXX XXXXXX"
                            value={checkoutForm.mobile}
                            onChange={(e) => setCheckoutForm({...checkoutForm, mobile: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold focus:border-tech-orange transition-all outline-none" 
                          />
                        </div>
                      </div>

                      <button 
                        disabled={cartItems.length === 0 || !checkoutForm.email || !checkoutForm.mobile}
                        onClick={() => {
                          const newOrderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
                          const newOrder = {
                            id: newOrderId,
                            date: new Date().toLocaleDateString(),
                            items: [...cartItems],
                            total: cartTotal,
                            status: 'DEPLOYED',
                            email: checkoutForm.email,
                            mobile: checkoutForm.mobile
                          };
                          setUserOrders(prev => [newOrder, ...prev]);
                          setIsOrderSuccess(true);
                          setAdminNotifications(prev => [{
                            id: Math.random().toString(36).substring(7),
                            text: `New Protocol Order: ${newOrderId} received from ${checkoutForm.email}`,
                            type: 'order',
                            time: 'Just now'
                          }, ...prev]);
                          
                          // Update customer stats locally
                          setCustomers(prev => prev.map(c => {
                            if (c.email === checkoutForm.email) {
                              const currentTotal = parseInt(c.totalValue.replace(/[^0-9]/g, '')) || 0;
                              return {
                                ...c,
                                totalOrders: c.totalOrders + 1,
                                totalValue: `৳${(currentTotal + cartTotal).toLocaleString()}`,
                                status: (c.totalOrders + 1) > 5 ? 'VIP' : 'ACTIVE'
                              };
                            }
                            return c;
                          }));
                          console.log(`SIMULATION: Order email sent to ${checkoutForm.email}`);
                        }}
                        className="w-full py-5 bg-tech-orange text-white rounded-2xl font-display font-black text-xs tracking-[0.3em] hover:brightness-110 active:scale-95 disabled:opacity-20 uppercase transition-all"
                      >
                        CONFIRM PROTOCOL
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer / Payment Full Width */}
      <footer className="bg-tech-dark text-white pt-20 pb-10 px-4 md:px-8 xl:px-12 mt-12 border-t border-white/5 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-1 bg-tech-orange" />
        <div className="max-w-[1800px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute -inset-1 bg-white/10 rounded-full" />
                  <img src={IMAGES.logo} alt="Logo" className="h-12 w-12 relative z-10 rounded-full bg-white object-contain p-1.5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-display font-black text-white leading-none">TECH</span>
                  <span className="text-xs font-display font-bold text-tech-orange tracking-widest leading-none">BRIDGE</span>
                </div>
              </div>
              <p className="text-sm text-white/60 leading-relaxed max-w-xs">
                Tech Bridge is your gateway to the world of robotics, 3D printing and smart electronics. We provide premium components with local support.
              </p>
            </div>
            
            <div>
              <h5 className="font-display font-bold text-sm mb-6 text-tech-orange">QUICK LINKS</h5>
              <ul className="space-y-3 text-sm text-white/50">
                <li className="hover:text-white transition-colors cursor-pointer">Order Tracking</li>
                <li className="hover:text-white transition-colors cursor-pointer">Privacy Policy</li>
                <li className="hover:text-white transition-colors cursor-pointer">Shipping & Returns</li>
                <li className="hover:text-white transition-colors cursor-pointer">Terms of Service</li>
              </ul>
            </div>

            <div>
              <h5 className="font-display font-bold text-sm mb-6 text-tech-orange">OUR PRODUCTS</h5>
              <ul className="space-y-3 text-sm text-white/50">
                <li className="hover:text-white transition-colors cursor-pointer">Development Boards</li>
                <li className="hover:text-white transition-colors cursor-pointer">Sensor Modules</li>
                <li className="hover:text-white transition-colors cursor-pointer">Mechanical Parts</li>
                <li className="hover:text-white transition-colors cursor-pointer">Power Supplies</li>
              </ul>
            </div>

            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <h5 className="font-display font-bold text-sm mb-4 text-white">NEWSLETTER</h5>
              <p className="text-xs text-white/50 mb-4">Get the latest component arrivals and tech news.</p>
              <div className="flex gap-2">
                <input type="text" placeholder="Email" className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-xs flex-grow focus:outline-none focus:border-tech-orange transition-colors" />
                <button className="bg-tech-orange px-6 py-2 rounded-xl text-[10px] font-black tracking-widest hover:brightness-110 transition-all shadow-lg shadow-tech-orange/20 active:scale-[0.95]">JOIN</button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-[10px] text-white/40 tracking-widest uppercase">© 2026 Tech Bridge Automation Ltd. All Rights Reserved.</p>
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 grayscale group hover:grayscale-0 transition-all cursor-crosshair">
                <ShieldCheck className="w-5 h-5 text-tech-orange" />
                <span className="text-[10px] font-bold tracking-widest text-white/40 group-hover:text-white/80 transition-colors uppercase">PCI Compliance Verified</span>
              </div>
              <div className="flex items-center gap-4 border-l border-white/10 pl-8">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-30 hover:opacity-100 transition-opacity" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-30 hover:opacity-100 transition-opacity" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-30 hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ label, active, icon, onClick }: { label: string; active?: boolean; icon: React.ReactNode, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-2 text-xs font-bold transition-all relative group h-10 px-4 rounded-xl ${active ? 'text-tech-orange bg-white/5' : 'text-white/70 hover:text-white'}`}
    >
      {icon}
      {label}
      <span className={`absolute -bottom-1 left-0 h-0.5 bg-tech-orange transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'}`} />
    </button>
  );
}

function AdminNavItem({ icon, label, active, badge, onClick }: { icon: React.ReactNode, label: string, active?: boolean, badge?: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all group ${active ? 'bg-tech-orange text-white' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
    >
      <div className="flex items-center gap-4">
        <span className={`${active ? 'text-white' : 'text-tech-orange'} group-hover:scale-110 transition-transform`}>{icon}</span>
        <span className="text-[10px] font-black tracking-widest">{label}</span>
      </div>
      {badge && (
        <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black ${active ? 'bg-white/20 text-white' : 'bg-tech-orange/20 text-tech-orange'}`}>
          {badge}
        </span>
      )}
    </button>
  );
}

function StatCard({ label, value, subValue, icon, iconBg = 'bg-tech-orange/10' }: { label: string, value: string, subValue: string, icon: React.ReactNode, iconBg?: string }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 neo-shadow">
      <div className="flex items-center justify-between mb-8">
        <span className="text-[10px] font-black text-tech-blue/40 tracking-widest uppercase">{label}</span>
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
      </div>
      <p className="text-3xl font-display font-black text-tech-blue mb-2">{value}</p>
      <p className="text-[10px] font-bold text-gray-400 tracking-wide">{subValue}</p>
    </div>
  );
}

function ActivityRow({ id, user, amount, status, isPending }: { id: string, user: string, amount: string, status: string, isPending?: boolean, key?: any }) {
  return (
    <tr className="group hover:bg-gray-50 transition-colors">
      <td className="px-6 py-8">
        <span className="text-xs font-black text-tech-blue leading-none">{id}</span>
      </td>
      <td className="px-6 py-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-[10px] text-tech-blue">{user.charAt(0)}</div>
          <span className="text-xs font-bold text-tech-blue">{user}</span>
        </div>
      </td>
      <td className="px-6 py-8 text-xs font-black text-tech-blue">{amount}</td>
      <td className="px-6 py-8">
        <span className={`px-3 py-1.5 rounded-full text-[9px] font-black tracking-widest ${isPending ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
          {status}
        </span>
      </td>
      <td className="px-6 py-8">
        <button className="text-[10px] font-black text-tech-orange hover:underline tracking-widest">DETAILS</button>
      </td>
    </tr>
  );
}
