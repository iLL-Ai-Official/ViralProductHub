import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChatAssistant } from "@/components/ChatAssistant";
import { ChevronRight, ChevronLeft, Sparkles, Zap, Search as SearchIcon } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useCallback, useEffect } from "react";
import useEmblaCarousel from 'embla-carousel-react';

// Import all unique product images
import logo from '@assets/itsill_store_no_bg_cleaner_1763779505436.png';
import heroBg from '@assets/generated_images/neon_cyan_magenta_tech_background.png';
import damascusKnife from '@assets/generated_images/damascus_carbon_tactical_knife.png';
import flamethrower from '@assets/generated_images/adjustable_flamethrower_torch.png';
import laserPointer from '@assets/generated_images/red_laser_pointer_pro.png';
import pocketKnife from '@assets/generated_images/pearl_handle_luxury_knife.png';
import tacticalLaser from '@assets/generated_images/tactical_flashlight_laser.png';
import moonLamp from '@assets/generated_images/levitating_moon_lamp_pro.png';
import gimbal from '@assets/generated_images/professional_phone_gimbal.png';
import smartMug from '@assets/generated_images/smart_temperature_mug.png';
import cloudLight from '@assets/generated_images/rgb_cloud_light_pro.png';
import arGlasses from '@assets/generated_images/ar_smart_glasses.png';
import chargingStation from '@assets/generated_images/multi-device_charging_station.png';
import rgbKeyboard from '@assets/generated_images/rgb_mechanical_keyboard.png';
import smartBottle from '@assets/generated_images/smart_hydration_bottle.png';
import ringLight from '@assets/generated_images/professional_ring_light_4k.png';
import ssd from '@assets/generated_images/portable_ssd_2tb.png';
import webcam from '@assets/generated_images/8k_webcam_ultra.png';
import microphone from '@assets/generated_images/condenser_microphone_pro.png';
import monitorBar from '@assets/generated_images/monitor_light_bar_ai.png';
import usbHub from '@assets/generated_images/usb_hub_7-port_pro.png';
import audioInterface from '@assets/generated_images/audio_interface_usb_pro.png';
import thermalCamera from '@assets/generated_images/thermal_camera_attachment.png';
import airPurifier from '@assets/generated_images/portable_air_purifier_pro.png';
import neonKit from '@assets/generated_images/programmable_led_neon_kit.png';
import deskLamp from '@assets/generated_images/smart_desk_lamp_ai.png';
import gamingChair from '@assets/generated_images/rgb_gaming_chair_elite.png';
import drone from '@assets/generated_images/mini_4k_drone_pro.png';
import neuralHeadset from '@assets/generated_images/neural_interface_headset.png';
import hologramProjector from '@assets/generated_images/holographic_projector_mini.png';
import coolingPad from '@assets/generated_images/quantum_cooling_pad.png';
import coffeeMug from '@assets/generated_images/self-stirring_coffee_mug.png';
import orbSpeaker from '@assets/generated_images/levitating_orb_speaker.png';
import plantMonitor from '@assets/generated_images/smart_plant_monitor.png';
import xlrCables from '@assets/generated_images/xlr_cable_bundle_pro.png';
import popFilter from '@assets/generated_images/pop_filter_studio.png';
import cableManagement from '@assets/generated_images/cable_management_system.png';
import airMonitor from '@assets/generated_images/air_quality_monitor.png';
import gamingMouse from '@assets/generated_images/rgb_gaming_mouse_pro.png';
import earbuds from '@assets/generated_images/premium_wireless_earbuds.png';
import homeHub from '@assets/generated_images/smart_home_hub.png';
import projector from '@assets/generated_images/portable_4k_projector.png';
import infraredAttachment from '@assets/generated_images/infrared_thermal_attachment.png';
import smartLock from '@assets/generated_images/smart_door_lock_biometric.png';
import deskOrganizer from '@assets/generated_images/led_desk_organizer.png';
import smartwatch from '@assets/generated_images/luxury_smartwatch.png';
import vrHeadset from '@assets/generated_images/premium_vr_headset.png';
import powerBank from '@assets/generated_images/solar_power_bank_50000mah.png';
import hotSwapKeyboard from '@assets/generated_images/hot-swap_rgb_keyboard.png';
import wirelessCharger from '@assets/generated_images/multi-device_wireless_charger.png';
import headphones from '@assets/generated_images/premium_noise_canceling_headphones.png';
import securityCamera from '@assets/generated_images/smart_security_camera_4k.png';
import compoundBow from '@assets/generated_images/compound_bow_archery_equipment.png';
import arrowsBundle from '@assets/generated_images/archery_arrows_bundle_set.png';
import bbGun from '@assets/generated_images/tactical_bb_gun_air_rifle.png';
import superSoaker from '@assets/generated_images/super_soaker_water_blaster_gun.png';
import nerfGun from '@assets/generated_images/nerf_foam_dart_blaster_gun.png';
import nunchucks from '@assets/generated_images/martial_arts_nunchucks_weapon.png';
import dagger from '@assets/generated_images/tactical_combat_dagger.png';
import netGun from '@assets/generated_images/net_gun_launcher_toy.png';
import suctionClimber from '@assets/generated_images/suction_cup_wall_climber.png';
import boomerang from '@assets/generated_images/flying_boomerang_toy.png';
import ninjaStars from '@assets/generated_images/ninja_shuriken_throwing_stars.png';
import brassKnuckles from '@assets/generated_images/brass_knuckles_weapon.png';
import headgear from '@assets/generated_images/boxing_protective_headgear.png';
import safetyGlasses from '@assets/generated_images/safety_protective_glasses.png';
import pistolLighter from '@assets/generated_images/pistol_shaped_gun_lighter.png';
import waterPipe from '@assets/generated_images/glass_water_pipe_bong.png';
import smokingPipe from '@assets/generated_images/glass_smoking_pipe.png';
import rollingPapers from '@assets/generated_images/rolling_papers_tobacco_papers.png';
import vacuumBags from '@assets/generated_images/vacuum_sealed_storage_bags.png';
import musicProduction from '@assets/generated_images/music_production_daw_software.png';
import synthesizerMidi from '@assets/generated_images/virtual_synthesizer_midi_interface.png';
import digitalAudioWorkstation from '@assets/generated_images/professional_daw_suite_interface.png';
import musicPlugin from '@assets/generated_images/premium_audio_plugin_bundle.png';
import djController from '@assets/generated_images/professional_dj_controller_deck.png';
import acousticGuitar from '@assets/generated_images/professional_acoustic_guitar.png';
import electricGuitar from '@assets/generated_images/premium_electric_guitar.png';
import ukulele from '@assets/generated_images/soprano_ukulele_instrument.png';
import turntable from '@assets/generated_images/vinyl_turntable_record_player.png';
import vinylRecords from '@assets/generated_images/vinyl_records_collection_bundle.png';
import handmadeJewelry from '@assets/generated_images/handmade_jewelry_set.png';
import craftedWoodArt from '@assets/generated_images/handcrafted_wooden_art_piece.png';
import artisanalCandles from '@assets/generated_images/artisanal_scented_candles.png';
import handmadeLeatherBag from '@assets/generated_images/handmade_leather_bag.png';
import videoEditingSoftware from '@assets/generated_images/video_editing_software_suite.png';
import motionGraphicsPlugin from '@assets/generated_images/motion_graphics_plugin_4k.png';
import stockVideoFootage from '@assets/generated_images/stock_video_footage_library.png';
import videoTransitionPack from '@assets/generated_images/premium_video_transition_pack.png';
import virtualCameraEffects from '@assets/generated_images/virtual_camera_effects_suite.png';

const BLOG_POSTS = [
  { id: 1, slug: "why-creators-obsessed-299-drone", title: "Why Creators Are Obsessed With This $299 Drone", category: "GADGETS", excerpt: "The ultimate vlogging companion that's changing how creators capture content. Here's why it went viral.", date: "Nov 19, 2024", readTime: "5 min" },
  { id: 2, slug: "ai-powered-lighting-professional-budget", title: "AI-Powered Lighting Setup: Professional Content on Budget", category: "TECH", excerpt: "We tested the latest AI lights and the results are insane. Content creators are abandoning traditional setups.", date: "Nov 18, 2024", readTime: "8 min" },
  { id: 3, slug: "mechanical-keyboard-tiktok-trend", title: "The Mechanical Keyboard Trend That's Exploding on TikTok", category: "VIRAL", excerpt: "RGB keyboards are everywhere. But is the hype justified? We breakdown the best options for streamers.", date: "Nov 17, 2024", readTime: "6 min" },
  { id: 4, slug: "sony-vs-apple-headphone-showdown", title: "Sony vs Apple: Headphone Showdown 2024", category: "REVIEWS", excerpt: "Which flagship noise-canceling headphones reign supreme? Our detailed comparison and winner announcement.", date: "Nov 16, 2024", readTime: "7 min" },
  { id: 5, slug: "thermal-camera-revealed-home-problems", title: "This Thermal Camera Revealed My Home's Hidden Problems", category: "GADGETS", excerpt: "Thermal imaging isn't just for infrared enthusiasts anymore. See what changed in my home setup.", date: "Nov 15, 2024", readTime: "5 min" },
  { id: 6, slug: "gaming-setup-2024-console-comparison", title: "Gaming Setup 2024: The Ultimate Creator Console Comparison", category: "GAMING", excerpt: "PlayStation 5 vs Xbox Series X: Which console wins for streaming? Full specs and performance breakdown.", date: "Nov 14, 2024", readTime: "9 min" },
  { id: 7, slug: "ring-lights-creators-under-150", title: "Best Ring Lights for Content Creators Under $150", category: "TECH", excerpt: "Professional ring lighting doesn't have to break the bank. We tested 10 options and ranked them.", date: "Nov 13, 2024", readTime: "6 min" },
  { id: 8, slug: "ai-desk-lamp-circadian-rhythm", title: "The AI Desk Lamp That Adapts to Your Circadian Rhythm", category: "INNOVATION", excerpt: "Sleep better with smart lighting tech. Here's how this lamp uses AI to optimize your health.", date: "Nov 12, 2024", readTime: "5 min" },
  { id: 9, title: "Why Smart Water Bottles Are Trending With Fitness Influencers", category: "WELLNESS", excerpt: "Hydration tracking is now a trend. See which smart bottles are changing the fitness game.", date: "Nov 11, 2024", readTime: "4 min" },
  { id: 10, title: "Portable SSD Showdown: Speed Test Results Shocking", category: "TECH", excerpt: "We tested the fastest external drives. Here are the results that surprised even us.", date: "Nov 10, 2024", readTime: "7 min" },
  { id: 11, title: "8K Webcam vs Professional Setup: The Cost Analysis", category: "STREAMING", excerpt: "You might not need expensive professional gear. This 8K webcam changes the game for streamers.", date: "Nov 9, 2024", readTime: "6 min" },
  { id: 12, title: "The Hologram Projector: Sci-Fi Technology Now Available", category: "INNOVATION", excerpt: "Holographic displays are finally consumer-ready. See what this tiny projector can do.", date: "Nov 8, 2024", readTime: "5 min" },
  { id: 13, title: "Condenser Microphone Guide: Which One Sounds Best?", category: "AUDIO", excerpt: "We compared studio microphones for podcasters and musicians. The winner surprised us.", date: "Nov 7, 2024", readTime: "8 min" },
  { id: 14, title: "Smart Home Hub Comparison: Alexa vs Google vs Apple", category: "SMART HOME", excerpt: "Which smart assistant ecosystem is truly the best? Full breakdown for 2024.", date: "Nov 6, 2024", readTime: "9 min" },
  { id: 15, title: "AR Glasses Just Got Real (And They're Actually Good)", category: "AR/VR", excerpt: "After years of disappointment, AR glasses finally deliver. Full review and use cases.", date: "Nov 5, 2024", readTime: "7 min" },
  { id: 16, title: "Noise-Canceling Showdown: Which Headphones Win?", category: "AUDIO", excerpt: "Three of the best noise-canceling headphones tested side by side. Here's the winner.", date: "Nov 4, 2024", readTime: "6 min" },
  { id: 17, title: "USB Hub That Changed My Desk Setup Forever", category: "GADGETS", excerpt: "A simple USB hub that solves every connectivity problem. Why didn't I buy this sooner?", date: "Nov 3, 2024", readTime: "4 min" },
  { id: 18, title: "Monitor Light Bar: Does the Hype Match Reality?", category: "TECH", excerpt: "Monitor backlighting with AI color matching. We test if it really improves your viewing experience.", date: "Nov 2, 2024", readTime: "5 min" },
  { id: 19, title: "Neural Interface Headset: The Future of Gaming?", category: "INNOVATION", excerpt: "Brain-computer interfaces are here. This headset lets you control games with your mind.", date: "Nov 1, 2024", readTime: "8 min" },
  { id: 20, title: "Best Cooling Pad for Gaming Laptops 2024", category: "GAMING", excerpt: "Quantum cooling technology tested on high-end gaming laptops. Here are the results.", date: "Oct 31, 2024", readTime: "5 min" },
  { id: 21, title: "RGB Everything: Why Gamers Love Color-Changing Gear", category: "GAMING", excerpt: "From keyboards to chairs, RGB lighting dominates. Here's why and which products stand out.", date: "Oct 30, 2024", readTime: "6 min" },
  { id: 22, title: "Levitating Speaker: Physics Meets Audio Technology", category: "AUDIO", excerpt: "How does a floating speaker work? We break down the technology and test the sound quality.", date: "Oct 29, 2024", readTime: "5 min" },
  { id: 23, title: "DJI Drone vs Competitors: Which One Should You Buy?", category: "GADGETS", excerpt: "The best drones for 4K video production. Full comparison with specs and price breakdown.", date: "Oct 28, 2024", readTime: "7 min" },
  { id: 24, title: "Smart Plant Monitor: The Gadget That Kept My Plants Alive", category: "GADGETS", excerpt: "AI soil monitoring changed my plant care routine. See if this smart monitor is worth it.", date: "Oct 27, 2024", readTime: "4 min" },
  { id: 25, title: "Programmable LED Neon Kits: Transform Your Room", category: "DECOR", excerpt: "Custom LED setups for gaming rooms and streaming studios. We review the best options.", date: "Oct 26, 2024", readTime: "6 min" },
  { id: 26, title: "Self-Stirring Coffee Mug: Gadget or Gimmick?", category: "GADGETS", excerpt: "This automatic stirring mug uses AI to keep your coffee at the perfect temperature. Is it real?", date: "Oct 25, 2024", readTime: "4 min" },
  { id: 27, title: "Gaming Chair RGB: Comfort Meets Aesthetics", category: "GAMING", excerpt: "High-end gaming chairs with built-in LED lighting. We test comfort and durability.", date: "Oct 24, 2024", readTime: "6 min" },
  { id: 28, title: "Biometric Smart Lock: Is Your Door Smart Now?", category: "SMART HOME", excerpt: "Fingerprint and facial recognition locks tested for security and convenience.", date: "Oct 23, 2024", readTime: "5 min" },
  { id: 29, title: "Professional Pop Filter Guide for Audio Quality", category: "AUDIO", excerpt: "Why pop filters matter for recording. We test studio-grade options for podcasters.", date: "Oct 22, 2024", readTime: "4 min" },
  { id: 30, title: "Cable Management Revolution: Organize Your Setup", category: "TECH", excerpt: "Professional cable systems that make your desk look pristine. Before and after showcase.", date: "Oct 21, 2024", readTime: "5 min" },
  { id: 31, title: "Air Quality Monitor: Should You Care About Indoor Air?", category: "WELLNESS", excerpt: "Smart sensors that track air quality and pollution. Full review of top models.", date: "Oct 20, 2024", readTime: "5 min" },
  { id: 32, title: "RGB Gaming Mouse: Performance vs RGB Bling", category: "GAMING", excerpt: "Do RGB gaming mice actually improve your gameplay? We tested and compared.", date: "Oct 19, 2024", readTime: "5 min" },
  { id: 33, title: "Premium Wireless Earbuds Comparison 2024", category: "AUDIO", excerpt: "True wireless vs traditional Bluetooth. Which earbuds offer the best audio quality?", date: "Oct 18, 2024", readTime: "6 min" },
  { id: 34, title: "Smart Security Camera: Your Home's Personal Guard", category: "SMART HOME", excerpt: "4K security cameras with AI monitoring. Full setup guide and product recommendations.", date: "Oct 17, 2024", readTime: "7 min" },
  { id: 35, title: "XLR Cables: Why Studio Professionals Choose Quality", category: "AUDIO", excerpt: "Professional audio cables for recording studios. Does expensive gear really sound better?", date: "Oct 16, 2024", readTime: "5 min" },
  { id: 36, title: "Thermal Imaging for Home Inspections: What It Shows", category: "TECH", excerpt: "Infrared technology reveals heat loss in homes. Complete guide to thermal imaging.", date: "Oct 15, 2024", readTime: "6 min" },
  { id: 37, title: "Portable Air Purifier: Clean Air Anywhere", category: "WELLNESS", excerpt: "HEPA filtration in a compact package. Review of best portable air purifiers for travelers.", date: "Oct 14, 2024", readTime: "5 min" },
  { id: 38, title: "Apple MacBook vs Windows Laptops: Which is Better?", category: "TECH", excerpt: "M2 chip performance vs Windows alternatives. Full comparison for creators and professionals.", date: "Oct 13, 2024", readTime: "8 min" },
  { id: 39, title: "iPad Pro 2024: Tablet Gaming Powerhouse", category: "TECH", excerpt: "Latest iPad specs and performance testing. Is it worth the premium price?", date: "Oct 12, 2024", readTime: "6 min" },
  { id: 40, title: "Nintendo Switch OLED: The Gaming Upgrade You Need", category: "GAMING", excerpt: "OLED screen technology changes everything. Full review of the latest Switch model.", date: "Oct 11, 2024", readTime: "5 min" },
  { id: 41, title: "VR Headsets Comparison: Meta vs PlayStation vs HTC", category: "AR/VR", excerpt: "The best virtual reality experiences available now. Full specs and game compatibility.", date: "Oct 10, 2024", readTime: "7 min" },
  { id: 42, title: "Google Pixel Watch vs Apple Watch vs Galaxy Watch", category: "WEARABLES", excerpt: "Smartwatch showdown with fitness features, design, and price comparison.", date: "Oct 9, 2024", readTime: "7 min" },
  { id: 43, title: "Wireless Charging Station: The Clutter Solution", category: "TECH", excerpt: "Multi-device charging pads that keep your desk organized. Full review of top models.", date: "Oct 8, 2024", readTime: "4 min" },
  { id: 44, title: "USB-C Everything: The Future of Connectivity", category: "TECH", excerpt: "USB-C adoption across devices. How the new standard is changing electronics.", date: "Oct 7, 2024", readTime: "5 min" },
  { id: 45, title: "Projector Technology: 4K Portable Projectors Tested", category: "TECH", excerpt: "Create a home theater with portable projectors. Performance and brightness comparison.", date: "Oct 6, 2024", readTime: "6 min" },
  { id: 46, title: "Content Creator Setup 2024: Full Equipment Guide", category: "STREAMING", excerpt: "Everything you need for YouTube, Twitch, and TikTok. Complete setup recommendations.", date: "Oct 5, 2024", readTime: "10 min" },
  { id: 47, title: "AI Tools for Video Editing: Automation Game-Changer", category: "TECH", excerpt: "Artificial intelligence is revolutionizing video production. Best AI editing software compared.", date: "Oct 4, 2024", readTime: "7 min" },
  { id: 48, title: "Mechanical Keyboard Switches: Cherry MX vs Alternatives", category: "GAMING", excerpt: "Switch types explained: linear, tactile, clicky. Which is best for gaming and typing?", date: "Oct 3, 2024", readTime: "6 min" },
  { id: 49, title: "Streaming Setup for Beginners: Don't Overspend", category: "STREAMING", excerpt: "Start streaming without expensive gear. Budget setup guide for new streamers.", date: "Oct 2, 2024", readTime: "5 min" },
  { id: 50, title: "4K vs 8K Cameras: Is Ultra HD Resolution Worth It?", category: "TECH", excerpt: "Camera resolution explained. When you should upgrade to 8K and when 4K is enough.", date: "Oct 1, 2024", readTime: "6 min" },
  { id: 51, title: "GPU Shortage: Impact on Gaming and Content Creation", category: "TECH", excerpt: "Graphics card availability and pricing. When will GPUs be affordable again?", date: "Sep 30, 2024", readTime: "7 min" },
  { id: 52, title: "Monitor vs TV for Gaming: Which Display Wins?", category: "GAMING", excerpt: "Response time, resolution, and price. Gaming monitor vs TV comparison.", date: "Sep 29, 2024", readTime: "6 min" },
  { id: 53, title: "SSD Speed Test: NVMe vs SATA Comparison", category: "TECH", excerpt: "Storage speed breakdown. Do you really need the fastest SSD?", date: "Sep 28, 2024", readTime: "5 min" },
  { id: 54, title: "Desk Setup Ergonomics: Prevent Gaming Injuries", category: "WELLNESS", excerpt: "Proper posture and setup for long gaming sessions. Complete ergonomic guide.", date: "Sep 27, 2024", readTime: "6 min" },
  { id: 55, title: "Internet Speed: How Much Bandwidth Do You Need?", category: "TECH", excerpt: "Gaming latency, streaming quality, and download speeds explained.", date: "Sep 26, 2024", readTime: "5 min" },
  { id: 56, title: "Cooling Solutions for High-End Gaming PCs", category: "GAMING", excerpt: "Air cooling vs liquid cooling. Which keeps your PC cooler and quieter?", date: "Sep 25, 2024", readTime: "6 min" },
  { id: 57, title: "Gaming Headset Audio Quality Tested", category: "AUDIO", excerpt: "Surround sound gaming headsets compared. Which one gives you the competitive edge?", date: "Sep 24, 2024", readTime: "5 min" },
  { id: 58, title: "RGB Lighting: Does it Improve Gaming Performance?", category: "GAMING", excerpt: "Is RGB just cosmetic or does it actually help? Deep dive into gaming aesthetics.", date: "Sep 23, 2024", readTime: "5 min" },
  { id: 59, title: "Wireless vs Wired Peripherals: Latency Matters", category: "GAMING", excerpt: "Does wireless hurt gaming performance? Testing response times and reliability.", date: "Sep 22, 2024", readTime: "5 min" },
  { id: 60, title: "Budget Gaming PC Build 2024", category: "GAMING", excerpt: "Best budget components for 1080p and 1440p gaming. Full parts list and guide.", date: "Sep 21, 2024", readTime: "8 min" },
  { id: 61, title: "Creator Economy: Best Tools for Online Success", category: "BUSINESS", excerpt: "Tools and platforms that help creators monetize their content.", date: "Sep 20, 2024", readTime: "7 min" },
  { id: 62, title: "Artificial Intelligence in Everyday Gadgets", category: "INNOVATION", excerpt: "How AI is changing the devices we use daily. Examples and impact.", date: "Sep 19, 2024", readTime: "6 min" },
  { id: 63, title: "Sustainability: Eco-Friendly Tech Products", category: "TECH", excerpt: "Green technology and sustainable gadgets for environmentally conscious consumers.", date: "Sep 18, 2024", readTime: "5 min" },
  { id: 64, title: "Cryptocurrency Hardware Wallets: Secure Your Assets", category: "TECH", excerpt: "Cold storage wallets for Bitcoin and crypto. Security and ease of use compared.", date: "Sep 17, 2024", readTime: "6 min" },
  { id: 65, title: "Blockchain Technology Beyond Bitcoin", category: "TECH", excerpt: "How blockchain is changing industries beyond cryptocurrency.", date: "Sep 16, 2024", readTime: "7 min" },
  { id: 66, title: "5G Technology: What Changed?", category: "TECH", excerpt: "5G network explained. Speeds, coverage, and real-world impact.", date: "Sep 15, 2024", readTime: "6 min" },
  { id: 67, title: "Quantum Computing: The Future of Processing", category: "INNOVATION", excerpt: "Quantum computers explained for beginners. When will this technology arrive?", date: "Sep 14, 2024", readTime: "7 min" },
  { id: 68, title: "Cybersecurity for Content Creators", category: "TECH", excerpt: "Protecting your accounts, content, and personal data online.", date: "Sep 13, 2024", readTime: "6 min" },
  { id: 69, title: "Password Management: Keep Your Data Safe", category: "TECH", excerpt: "Best password managers and security practices for 2024.", date: "Sep 12, 2024", readTime: "5 min" },
  { id: 70, title: "VPN Technology Explained: Privacy & Security", category: "TECH", excerpt: "How VPNs work and why you might need one.", date: "Sep 11, 2024", readTime: "6 min" },
  { id: 71, title: "Cloud Storage: Google, Apple, Microsoft Compared", category: "TECH", excerpt: "Which cloud service is best for storing and sharing files?", date: "Sep 10, 2024", readTime: "6 min" },
  { id: 72, title: "Email Providers: Privacy and Features Comparison", category: "TECH", excerpt: "Gmail vs Proton vs Outlook. Which email service respects your privacy?", date: "Sep 9, 2024", readTime: "5 min" },
  { id: 73, title: "Social Media Trends: What's Going Viral?", category: "CULTURE", excerpt: "Latest trends on TikTok, Instagram, YouTube, and Twitter.", date: "Sep 8, 2024", readTime: "5 min" },
  { id: 74, title: "Influencer Marketing: How Creators Make Money", category: "BUSINESS", excerpt: "Sponsorships, affiliate marketing, and monetization strategies.", date: "Sep 7, 2024", readTime: "7 min" },
  { id: 75, title: "NFT Technology and Digital Collectibles", category: "TECH", excerpt: "What are NFTs? Understanding blockchain-based digital assets.", date: "Sep 6, 2024", readTime: "6 min" },
  { id: 76, title: "Metaverse Technology: Virtual Worlds Explained", category: "INNOVATION", excerpt: "What is the metaverse and what does it mean for gaming and socializing?", date: "Sep 5, 2024", readTime: "7 min" },
  { id: 77, title: "Web3: The Next Internet Revolution", category: "TECH", excerpt: "Decentralized internet explained. How Web3 differs from Web2.", date: "Sep 4, 2024", readTime: "7 min" },
  { id: 78, title: "Machine Learning Basics for Non-Technical People", category: "TECH", excerpt: "How machine learning powers AI assistants, recommendations, and more.", date: "Sep 3, 2024", readTime: "6 min" },
  { id: 79, title: "Voice Assistants: Alexa vs Google vs Siri", category: "SMART HOME", excerpt: "Comparing smart assistants for accuracy, features, and privacy.", date: "Sep 2, 2024", readTime: "6 min" },
  { id: 80, title: "Biometric Technology: Fingerprint to Facial Recognition", category: "TECH", excerpt: "How biometric security works and why it's becoming standard.", date: "Sep 1, 2024", readTime: "6 min" },
  { id: 81, title: "Foldable Phones: Are They Ready for Mainstream?", category: "TECH", excerpt: "Samsung and other foldable phones tested. Durability and practicality.", date: "Aug 31, 2024", readTime: "6 min" },
  { id: 82, title: "Camera Phone Technology: What Makes Photos Great?", category: "TECH", excerpt: "Computational photography, sensors, and lenses explained.", date: "Aug 30, 2024", readTime: "6 min" },
  { id: 83, title: "Smartphone Lifespan: When to Upgrade?", category: "TECH", excerpt: "Phone longevity, software support, and upgrade cycles.", date: "Aug 29, 2024", readTime: "5 min" },
  { id: 84, title: "Battery Technology: Why Batteries Degrade", category: "TECH", excerpt: "How to extend battery life and when batteries need replacement.", date: "Aug 28, 2024", readTime: "5 min" },
  { id: 85, title: "Charging Technology: Fast Charging Explained", category: "TECH", excerpt: "Wired vs wireless charging. Is fast charging bad for batteries?", date: "Aug 27, 2024", readTime: "5 min" },
  { id: 86, title: "Solar Power Technology: Portable Solar Panels", category: "TECH", excerpt: "Renewable energy for gadgets. Solar chargers tested and reviewed.", date: "Aug 26, 2024", readTime: "5 min" },
  { id: 87, title: "Smart City Technology: Connected Urban Future", category: "INNOVATION", excerpt: "How smart city technology is transforming urban living.", date: "Aug 25, 2024", readTime: "6 min" },
  { id: 88, title: "IoT Devices: Making Your Home Smart", category: "SMART HOME", excerpt: "Internet of Things explained. Best smart home gadgets.", date: "Aug 24, 2024", readTime: "6 min" },
  { id: 89, title: "Wearable Technology: Beyond Smartwatches", category: "WEARABLES", excerpt: "Fitness trackers, AR glasses, and emerging wearables.", date: "Aug 23, 2024", readTime: "6 min" },
  { id: 90, title: "Drone Technology: Aerial Photography Explained", category: "GADGETS", excerpt: "How drones work and best uses for photography and video.", date: "Aug 22, 2024", readTime: "6 min" },
  { id: 91, title: "Robotic Technology: Robots Entering Our Homes", category: "INNOVATION", excerpt: "Cleaning robots, delivery drones, and autonomous helpers.", date: "Aug 21, 2024", readTime: "6 min" },
  { id: 92, title: "3D Printing: From Hobby to Manufacturing", category: "INNOVATION", excerpt: "3D printer technology and what you can actually make.", date: "Aug 20, 2024", readTime: "6 min" },
  { id: 93, title: "Augmented Reality Applications Beyond Gaming", category: "AR/VR", excerpt: "How AR is changing education, shopping, and work.", date: "Aug 19, 2024", readTime: "6 min" },
  { id: 94, title: "Virtual Reality Training and Enterprise Use", category: "AR/VR", excerpt: "VR beyond entertainment: medical training, corporate learning, simulation.", date: "Aug 18, 2024", readTime: "7 min" },
  { id: 95, title: "Tech Ethics: Privacy in the Modern World", category: "OPINION", excerpt: "Why data privacy matters and how to protect yourself.", date: "Aug 17, 2024", readTime: "6 min" },
  { id: 96, title: "Digital Wellness: Screen Time and Health", category: "WELLNESS", excerpt: "Impact of technology on mental and physical health.", date: "Aug 16, 2024", readTime: "5 min" },
  { id: 97, title: "Tech Addiction: Digital Detox Guide", category: "WELLNESS", excerpt: "Breaking technology addiction. Tips for healthy digital habits.", date: "Aug 15, 2024", readTime: "6 min" },
  { id: 98, title: "Remote Work Technology: Best Tools and Setup", category: "BUSINESS", excerpt: "Tools that make remote work productive and collaborative.", date: "Aug 14, 2024", readTime: "7 min" },
  { id: 99, title: "Cybersecurity Threats: Common Scams Explained", category: "TECH", excerpt: "Phishing, malware, ransomware, and how to stay safe online.", date: "Aug 13, 2024", readTime: "6 min" },
  { id: 100, title: "Future of Technology: Predictions for 2025", category: "INNOVATION", excerpt: "What tech trends will dominate next year? Our comprehensive forecast.", date: "Aug 12, 2024", readTime: "8 min" },
  { id: 101, title: "Gaming Performance: FPS vs Resolution Tradeoff", category: "GAMING", excerpt: "Frame rate versus visual quality. What matters most?", date: "Aug 11, 2024", readTime: "5 min" },
  { id: 102, title: "eSports Technology: Competitive Gaming Gear", category: "GAMING", excerpt: "What professional gamers use and why it matters.", date: "Aug 10, 2024", readTime: "6 min" },
  { id: 103, title: "Streaming Technology: OBS vs Other Software", category: "STREAMING", excerpt: "Best software for live streaming on Twitch and YouTube.", date: "Aug 9, 2024", readTime: "6 min" },
  { id: 104, title: "Video Codec Explained: H.264 vs H.265 vs AV1", category: "TECH", excerpt: "Video compression technology for streaming and storage.", date: "Aug 8, 2024", readTime: "6 min" },
  { id: 105, title: "Audio Engineering Basics for Content Creators", category: "AUDIO", excerpt: "Sound mixing, equalization, and mastering explained.", date: "Aug 7, 2024", readTime: "7 min" },
];

const PREMIUM_BRANDS = [
  { id: 101, title: "Apple AirPods Pro 2", price: "$249.00", originalPrice: "$349.00", rating: 4.9, reviews: 5234, description: "Active noise cancellation with adaptive audio and personalized sound.", isNew: true, amazonLink: "https://www.amazon.com/s?k=apple+airpods+pro+2&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 102, title: "Sony WH-1000XM5 Headphones", price: "$349.99", originalPrice: "$399.99", rating: 4.9, reviews: 4567, description: "Industry-leading noise canceling with premium sound quality.", isNew: true, amazonLink: "https://www.amazon.com/s?k=sony+wh1000xm5+headphones&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 103, title: "Meta Quest Pro VR", price: "$1,499.00", originalPrice: "$1,999.00", rating: 4.7, reviews: 2345, description: "Premium VR headset with advanced eye and face tracking.", isNew: false, amazonLink: "https://www.amazon.com/s?k=meta+quest+pro+vr&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 104, title: "Nintendo Switch OLED", price: "$349.99", rating: 4.8, reviews: 6789, description: "Premium handheld gaming console with vibrant OLED display.", isNew: false, amazonLink: "https://www.amazon.com/s?k=nintendo+switch+oled&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 105, title: "Samsung Galaxy Watch 6", price: "$299.00", originalPrice: "$399.00", rating: 4.8, reviews: 3456, description: "Advanced fitness tracking with stunning AMOLED display.", isNew: true, amazonLink: "https://www.amazon.com/s?k=samsung+galaxy+watch+6&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 106, title: "Google Pixel Watch 2", price: "$399.00", originalPrice: "$499.00", rating: 4.7, reviews: 2890, description: "Seamless Google integration with health and fitness features.", isNew: true, amazonLink: "https://www.amazon.com/s?k=google+pixel+watch+2&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 107, title: "DJI Air 2S Drone", price: "$749.00", originalPrice: "$999.00", rating: 4.8, reviews: 4123, description: "Professional cinematic 4K drone with 5.1mm camera sensor.", isNew: false, amazonLink: "https://www.amazon.com/s?k=dji+air+2s+drone&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 108, title: "PlayStation 5 Console", price: "$499.99", rating: 4.9, reviews: 7654, description: "Next-gen gaming with ultra-fast SSD and incredible performance.", isNew: false, amazonLink: "https://www.amazon.com/s?k=playstation+5+console&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 109, title: "Xbox Series X", price: "$499.99", rating: 4.8, reviews: 6543, description: "Most powerful console ever with 12 TFLOPS performance.", isNew: false, amazonLink: "https://www.amazon.com/s?k=xbox+series+x+console&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 110, title: "Google Nest Hub Max", price: "$229.00", originalPrice: "$299.00", rating: 4.6, reviews: 2134, description: "Smart display with video calling and gesture controls.", isNew: true, amazonLink: "https://www.amazon.com/s?k=google+nest+hub+max&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 111, title: "Apple MacBook Air M2", price: "$1,199.00", originalPrice: "$1,499.00", rating: 4.9, reviews: 5678, description: "Ultrabook with M2 chip and stunning Retina display.", isNew: true, amazonLink: "https://www.amazon.com/s?k=apple+macbook+air+m2&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 112, title: "iPad Pro 12.9 2024", price: "$1,099.00", originalPrice: "$1,299.00", rating: 4.8, reviews: 4321, description: "Powerful tablet with M2 chip and stunning display.", isNew: true, amazonLink: "https://www.amazon.com/s?k=ipad+pro+12+9+2024&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
];

const PRODUCTS = [
  { id: 1, image: damascusKnife, title: "Damascus Carbon Tactical Knife", price: "$249.99", originalPrice: "$349.99", rating: 4.9, reviews: 1240, description: "Premium Damascus steel folding knife with carbon fiber handle and professional-grade edge retention.", isNew: true, amazonLink: "https://www.amazon.com/s?k=damascus+tactical+knife&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 2, image: flamethrower, title: "Adjustable Flamethrower Torch", price: "$199.99", rating: 4.7, reviews: 856, description: "Precision flamethrower torch with adjustable flame for controlled burn applications.", isNew: false, amazonLink: "https://www.amazon.com/s?k=flamethrower+torch+professional&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 3, image: laserPointer, title: "Red Laser Pointer Pro", price: "$149.99", originalPrice: "$199.99", rating: 4.8, reviews: 1345, description: "Industrial-grade laser pointer with pinpoint accuracy up to 500m range.", isNew: true, amazonLink: "https://www.amazon.com/s?k=high+power+laser+pointer&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 4, image: pocketKnife, title: "Pearl Handle Luxury Knife", price: "$179.99", rating: 4.6, reviews: 567, description: "Vintage luxury pocket knife with mother-of-pearl inlay and Damascus blade.", isNew: false, amazonLink: "https://www.amazon.com/s?k=pearl+handle+pocket+knife&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 5, image: tacticalLaser, title: "Tactical Flashlight Laser", price: "$129.99", originalPrice: "$169.99", rating: 4.7, reviews: 890, description: "Military-grade tactical flashlight with integrated red laser module.", isNew: true, amazonLink: "https://www.amazon.com/s?k=tactical+flashlight+laser&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 6, image: moonLamp, title: "Levitating Moon Lamp Pro", price: "$89.99", originalPrice: "$129.99", rating: 4.8, reviews: 3421, description: "Magnetic levitating moon lamp with ultra-realistic crater details.", isNew: false, amazonLink: "https://www.amazon.com/s?k=magnetic+levitating+moon+lamp&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 7, image: gimbal, title: "Professional Phone Gimbal", price: "$149.00", originalPrice: "$199.00", rating: 4.9, reviews: 2156, description: "3-axis smartphone gimbal with AI tracking for smooth viral content.", isNew: false, amazonLink: "https://www.amazon.com/s?k=phone+gimbal+stabilizer&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 8, image: smartMug, title: "Smart Temperature Mug", price: "$129.95", rating: 4.7, reviews: 1876, description: "Smart mug with digital display that maintains your perfect drinking temperature.", isNew: false, amazonLink: "https://www.amazon.com/s?k=smart+temperature+control+mug&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 9, image: cloudLight, title: "RGB Cloud Light Pro", price: "$59.99", originalPrice: "$79.99", rating: 4.6, reviews: 2345, description: "Sound-reactive LED cloud light with dynamic RGB effects.", isNew: true, amazonLink: "https://www.amazon.com/s?k=cloud+light+led&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 10, image: arGlasses, title: "AR Smart Glasses", price: "$599.99", originalPrice: "$799.99", rating: 4.8, reviews: 1234, description: "Augmented reality glasses with holographic display and gesture control.", isNew: true, amazonLink: "https://www.amazon.com/s?k=ar+smart+glasses&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 11, image: chargingStation, title: "Multi-Device Charging Station", price: "$39.99", rating: 4.5, reviews: 2876, description: "Wireless charging pad for phones, watches, and earbuds simultaneously.", isNew: false, amazonLink: "https://www.amazon.com/s?k=wireless+charging+station&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 12, image: rgbKeyboard, title: "RGB Mechanical Keyboard", price: "$159.99", originalPrice: "$199.99", rating: 4.7, reviews: 3421, description: "Premium gaming keyboard with custom Cherry MX switches and RGB backlighting.", isNew: false, amazonLink: "https://www.amazon.com/s?k=mechanical+keyboard+rgb&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 13, image: smartBottle, title: "Smart Hydration Bottle", price: "$44.99", originalPrice: "$59.99", rating: 4.6, reviews: 1567, description: "LED hydration tracker bottle that syncs with fitness apps.", isNew: true, amazonLink: "https://www.amazon.com/s?k=smart+water+bottle&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 14, image: ringLight, title: "Professional Ring Light 4K", price: "$99.99", rating: 4.7, reviews: 2134, description: "Professional ring light with adjustable color temperature for content creators.", isNew: false, amazonLink: "https://www.amazon.com/s?k=ring+light+4k&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 15, image: ssd, title: "Portable SSD 2TB", price: "$149.99", rating: 4.8, reviews: 3876, description: "Ultra-fast external SSD perfect for creators and gamers.", isNew: false, amazonLink: "https://www.amazon.com/s?k=portable+ssd+2tb&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 16, image: webcam, title: "8K Webcam Ultra", price: "$199.99", originalPrice: "$249.99", rating: 4.7, reviews: 1456, description: "Ultra HD 8K webcam for professional streaming and calls.", isNew: true, amazonLink: "https://www.amazon.com/s?k=webcam+8k&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 17, image: microphone, title: "Condenser Microphone Pro", price: "$129.99", rating: 4.6, reviews: 2345, description: "Studio-grade condenser microphone for content creators.", isNew: false, amazonLink: "https://www.amazon.com/s?k=condenser+microphone&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 18, image: monitorBar, title: "Monitor Light Bar AI", price: "$89.99", rating: 4.5, reviews: 1876, description: "AI-powered monitor light bar that matches your screen colors.", isNew: false, amazonLink: "https://www.amazon.com/s?k=monitor+light+bar&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 19, image: usbHub, title: "USB Hub 7-Port Pro", price: "$34.99", rating: 4.4, reviews: 2567, description: "High-speed USB 3.2 hub with power delivery.", isNew: false, amazonLink: "https://www.amazon.com/s?k=usb+hub+7+port&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 20, image: audioInterface, title: "Audio Interface USB Pro", price: "$179.99", rating: 4.7, reviews: 1234, description: "Professional USB audio interface for home recording studio.", isNew: false, amazonLink: "https://www.amazon.com/s?k=usb+audio+interface&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 21, image: thermalCamera, title: "Thermal Camera Attachment", price: "$199.00", rating: 4.6, reviews: 987, description: "Infrared thermal imaging attachment for smartphones.", isNew: true, amazonLink: "https://www.amazon.com/s?k=thermal+camera+phone&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 22, image: airPurifier, title: "Portable Air Purifier Pro", price: "$129.99", originalPrice: "$179.99", rating: 4.5, reviews: 1678, description: "Compact HEPA air purifier with UV sterilization.", isNew: false, amazonLink: "https://www.amazon.com/s?k=portable+air+purifier&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 23, image: neonKit, title: "Programmable LED Neon Kit", price: "$89.99", rating: 4.4, reviews: 1456, description: "Custom programmable neon signs for any room or business.", isNew: false, amazonLink: "https://www.amazon.com/s?k=led+neon+signs&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 24, image: deskLamp, title: "Smart Desk Lamp AI", price: "$79.99", rating: 4.6, reviews: 2134, description: "AI-powered desk lamp that adjusts based on circadian rhythm.", isNew: false, amazonLink: "https://www.amazon.com/s?k=smart+desk+lamp&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 25, image: gamingChair, title: "RGB Gaming Chair Elite", price: "$349.99", rating: 4.7, reviews: 3456, description: "Ergonomic gaming chair with built-in LED lighting system.", isNew: true, amazonLink: "https://www.amazon.com/s?k=rgb+gaming+chair&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 26, image: drone, title: "Mini 4K Drone Pro", price: "$299.00", rating: 4.8, reviews: 2876, description: "Ultra-compact 4K drone with 30-minute flight time.", isNew: false, amazonLink: "https://www.amazon.com/s?k=mini+drone+4k&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 27, image: neuralHeadset, title: "Neural Interface Headset", price: "$399.00", rating: 4.5, reviews: 876, description: "Brain-computer interface for next-gen gaming and work.", isNew: true, amazonLink: "https://www.amazon.com/s?k=neural+interface+headset&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 28, image: hologramProjector, title: "Holographic Projector Mini", price: "$299.99", originalPrice: "$349.99", rating: 4.6, reviews: 1234, description: "Pocket-sized hologram projector for immersive display.", isNew: false, amazonLink: "https://www.amazon.com/s?k=holographic+projector&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 29, image: coolingPad, title: "Quantum Cooling Pad", price: "$79.99", rating: 4.5, reviews: 1567, description: "AI-powered cooling pad for laptops and gaming devices.", isNew: false, amazonLink: "https://www.amazon.com/s?k=laptop+cooling+pad&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 30, image: coffeeMug, title: "Self-Stirring Coffee Mug", price: "$49.99", originalPrice: "$69.99", rating: 4.4, reviews: 2345, description: "Automatic stirring mug with wireless charging.", isNew: false, amazonLink: "https://www.amazon.com/s?k=self+stirring+mug&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 31, image: orbSpeaker, title: "Levitating Orb Speaker", price: "$199.99", originalPrice: "$249.99", rating: 4.7, reviews: 2876, description: "Floating wireless speaker with 360° surround sound.", isNew: true, amazonLink: "https://www.amazon.com/s?k=levitating+bluetooth+speaker&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 32, image: plantMonitor, title: "Smart Plant Monitor", price: "$34.99", rating: 4.3, reviews: 1234, description: "AI soil monitor that tells you exactly when to water.", isNew: false, amazonLink: "https://www.amazon.com/s?k=smart+plant+sensor&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 33, image: xlrCables, title: "XLR Cable Bundle Pro", price: "$39.99", rating: 4.5, reviews: 987, description: "Premium XLR cables for professional audio studio setup.", isNew: false, amazonLink: "https://www.amazon.com/s?k=xlr+cable+studio&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 34, image: popFilter, title: "Pop Filter Studio", price: "$19.99", rating: 4.2, reviews: 1456, description: "Acoustic pop filter for professional audio recording.", isNew: false, amazonLink: "https://www.amazon.com/s?k=pop+filter+microphone&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 35, image: cableManagement, title: "Cable Management System", price: "$24.99", rating: 4.3, reviews: 1678, description: "Magnetic cable organizer for clean desk setup.", isNew: false, amazonLink: "https://www.amazon.com/s?k=cable+management+desk&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 36, image: airMonitor, title: "Air Quality Monitor", price: "$89.99", rating: 4.6, reviews: 1234, description: "Real-time air quality monitor with PM2.5 sensor.", isNew: true, amazonLink: "https://www.amazon.com/s?k=air+quality+monitor&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 37, image: gamingMouse, title: "RGB Gaming Mouse Pro", price: "$59.99", rating: 4.5, reviews: 2567, description: "Professional gaming mouse with high DPI sensor and RGB lighting.", isNew: false, amazonLink: "https://www.amazon.com/s?k=gaming+mouse+rgb&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 38, image: earbuds, title: "Premium Wireless Earbuds", price: "$129.99", originalPrice: "$179.99", rating: 4.7, reviews: 3876, description: "Luxury earbuds with noise cancellation and premium audio.", isNew: true, amazonLink: "https://www.amazon.com/s?k=wireless+earbuds&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 39, image: homeHub, title: "Smart Home Hub", price: "$99.99", rating: 4.6, reviews: 2134, description: "Central control hub for all your smart home devices.", isNew: false, amazonLink: "https://www.amazon.com/s?k=smart+home+hub&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 40, image: projector, title: "Portable 4K Projector", price: "$499.99", rating: 4.8, reviews: 1876, description: "Compact 4K projector with wireless connectivity.", isNew: true, amazonLink: "https://www.amazon.com/s?k=portable+4k+projector&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 41, image: infraredAttachment, title: "Infrared Thermal Attachment", price: "$179.99", rating: 4.5, reviews: 1345, description: "Thermal imaging camera attachment with smartphone interface.", isNew: false, amazonLink: "https://www.amazon.com/s?k=thermal+attachment+phone&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 42, image: smartLock, title: "Smart Door Lock Biometric", price: "$249.99", originalPrice: "$349.99", rating: 4.7, reviews: 2345, description: "Keyless door lock with fingerprint and keypad access.", isNew: true, amazonLink: "https://www.amazon.com/s?k=smart+door+lock&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 43, image: deskOrganizer, title: "LED Desk Organizer", price: "$44.99", rating: 4.4, reviews: 1567, description: "Minimalist desk organizer with wireless charging and USB ports.", isNew: false, amazonLink: "https://www.amazon.com/s?k=desk+organizer+led&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 44, image: smartwatch, title: "Luxury Smartwatch", price: "$399.99", originalPrice: "$499.99", rating: 4.8, reviews: 2876, description: "Premium smartwatch with AMOLED display and fitness tracking.", isNew: true, amazonLink: "https://www.amazon.com/s?k=luxury+smartwatch&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 45, image: vrHeadset, title: "Premium VR Headset", price: "$599.99", rating: 4.7, reviews: 1234, description: "Immersive VR headset with motion controllers included.", isNew: false, amazonLink: "https://www.amazon.com/s?k=vr+headset+premium&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 46, image: powerBank, title: "Solar Power Bank 50000mAh", price: "$79.99", rating: 4.5, reviews: 2134, description: "Portable solar power bank with foldable panels for outdoor use.", isNew: true, amazonLink: "https://www.amazon.com/s?k=solar+power+bank&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 47, image: hotSwapKeyboard, title: "Hot-Swap RGB Keyboard", price: "$149.99", rating: 4.6, reviews: 1876, description: "Programmable keyboard with hot-swappable switches.", isNew: false, amazonLink: "https://www.amazon.com/s?k=hot+swap+keyboard&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 48, image: wirelessCharger, title: "Multi-Device Wireless Charger", price: "$49.99", rating: 4.5, reviews: 2567, description: "Fast wireless charging pad with multiple device positions.", isNew: false, amazonLink: "https://www.amazon.com/s?k=wireless+charger+multi&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 49, image: headphones, title: "Premium Noise Canceling Headphones", price: "$349.99", originalPrice: "$449.99", rating: 4.8, reviews: 3456, description: "Over-ear headphones with premium noise cancellation technology.", isNew: true, amazonLink: "https://www.amazon.com/s?k=noise+canceling+headphones&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 50, image: securityCamera, title: "Smart Security Camera 4K", price: "$199.99", rating: 4.7, reviews: 2345, description: "4K security camera with night vision and motion detection.", isNew: false, amazonLink: "https://www.amazon.com/s?k=security+camera+4k&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 51, image: compoundBow, title: "Professional Compound Bow", price: "$349.99", originalPrice: "$449.99", rating: 4.8, reviews: 1876, description: "Carbon fiber compound bow with precision alignment and 70lb draw power.", isNew: true, amazonLink: "https://www.amazon.com/s?k=compound+bow+archery&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 52, image: arrowsBundle, title: "Carbon Fiber Arrows Bundle", price: "$79.99", rating: 4.7, reviews: 1234, description: "Professional carbon fiber arrows with fletching, 12-pack with quiver.", isNew: false, amazonLink: "https://www.amazon.com/s?k=carbon+arrows+archery&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 53, image: bbGun, title: "Tactical Airsoft BB Gun", price: "$199.99", originalPrice: "$249.99", rating: 4.6, reviews: 987, description: "Military-spec airsoft rifle with scope mount, 400 FPS velocity.", isNew: true, amazonLink: "https://www.amazon.com/s?k=airsoft+bb+gun+rifle&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 54, image: superSoaker, title: "Super Soaker 3000 Pro", price: "$79.99", originalPrice: "$99.99", rating: 4.5, reviews: 2456, description: "High-capacity water blaster with 3-liter tank and rapid-fire pump action.", isNew: true, amazonLink: "https://www.amazon.com/s?k=super+soaker+water+gun&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 55, image: nerfGun, title: "Nerf Elite Blaster Series", price: "$49.99", rating: 4.4, reviews: 3421, description: "High-performance foam dart blaster with 85-foot range and 50-dart cartridge.", isNew: false, amazonLink: "https://www.amazon.com/s?k=nerf+gun+blaster&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 56, image: nunchucks, title: "Professional Martial Arts Nunchucks", price: "$34.99", rating: 4.6, reviews: 876, description: "Black wooden nunchucks with chain, professional training weapon for martial arts.", isNew: false, amazonLink: "https://www.amazon.com/s?k=martial+arts+nunchucks&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 57, image: dagger, title: "Tactical Combat Dagger", price: "$79.99", originalPrice: "$99.99", rating: 4.5, reviews: 654, description: "Sharp tactical dagger with black handle, professional combat and utility blade.", isNew: true, amazonLink: "https://www.amazon.com/s?k=tactical+combat+dagger&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 58, image: netGun, title: "Net Gun Launcher", price: "$44.99", rating: 4.3, reviews: 543, description: "Projectile net gun launcher, bright tactical design with extended range.", isNew: false, amazonLink: "https://www.amazon.com/s?k=net+gun+launcher&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 59, image: suctionClimber, title: "Suction Cup Wall Climber", price: "$12.99", rating: 4.4, reviews: 2345, description: "Colorful figure with suction cup hands, climbs smooth surfaces and walls.", isNew: false, amazonLink: "https://www.amazon.com/s?k=suction+cup+climber+toy&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 60, image: boomerang, title: "Flying Boomerang Toy", price: "$19.99", rating: 4.5, reviews: 1876, description: "Aerodynamic returning boomerang, red and yellow design with extended flight time.", isNew: false, amazonLink: "https://www.amazon.com/s?k=flying+boomerang+toy&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 61, image: ninjaStars, title: "Ninja Shuriken Throwing Stars", price: "$24.99", rating: 4.4, reviews: 1234, description: "Professional metal throwing stars with leather pouch, sharp ninja stars set.", isNew: false, amazonLink: "https://www.amazon.com/s?k=ninja+shuriken+throwing+stars&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 62, image: brassKnuckles, title: "Brass Knuckles Self Defense", price: "$29.99", rating: 4.3, reviews: 765, description: "Gold metallic brass knuckles with palm grip, compact self-defense weapon.", isNew: false, amazonLink: "https://www.amazon.com/s?k=brass+knuckles+self+defense&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 63, image: headgear, title: "Boxing Protective Headgear", price: "$59.99", originalPrice: "$79.99", rating: 4.7, reviews: 1567, description: "Black padded boxing headgear with protective padding for combat sports.", isNew: true, amazonLink: "https://www.amazon.com/s?k=boxing+protective+headgear&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 64, image: safetyGlasses, title: "Safety Protective Glasses", price: "$9.99", rating: 4.2, reviews: 3421, description: "Clear lens protective eyewear, lab-grade safety glasses with black frames.", isNew: false, amazonLink: "https://www.amazon.com/s?k=safety+protective+glasses&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 65, image: pistolLighter, title: "Pistol Shaped Lighter", price: "$14.99", rating: 4.5, reviews: 2134, description: "Gun shaped lighter with metal construction, black tactical design, windproof flame.", isNew: false, amazonLink: "https://www.amazon.com/s?k=pistol+lighter&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 66, image: waterPipe, title: "Glass Water Pipe", price: "$49.99", originalPrice: "$69.99", rating: 4.6, reviews: 1876, description: "Decorative glass water pipe with multiple chambers, hand-blown design, tobacco use.", isNew: true, amazonLink: "https://www.amazon.com/s?k=glass+water+pipe&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 67, image: smokingPipe, title: "Decorative Glass Smoking Pipe", price: "$24.99", rating: 4.4, reviews: 1567, description: "Colorful artistic glass pipe, hand-blown design, perfect for tobacco and aromatherapy.", isNew: false, amazonLink: "https://www.amazon.com/s?k=glass+smoking+pipe&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 68, image: rollingPapers, title: "Rolling Papers Bundle", price: "$8.99", rating: 4.3, reviews: 3456, description: "Premium rolling papers pack with rolling machine, natural gum, all tobacco use.", isNew: false, amazonLink: "https://www.amazon.com/s?k=rolling+papers&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 69, image: vacuumBags, title: "Vacuum Sealed Storage Bags", price: "$12.99", originalPrice: "$16.99", rating: 4.7, reviews: 4567, description: "Reusable vacuum sealed storage bags, airtight preservation, 10-pack variety set.", isNew: true, amazonLink: "https://www.amazon.com/s?k=vacuum+sealed+bags&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 70, image: musicProduction, title: "Music Production DAW Software", price: "$299.99", originalPrice: "$399.99", rating: 4.8, reviews: 1234, description: "Professional digital audio workstation for music production and composition.", isNew: true, amazonLink: "https://www.amazon.com/s?k=music+production+software+daw&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 71, image: synthesizerMidi, title: "Virtual Synthesizer MIDI", price: "$149.99", rating: 4.7, reviews: 987, description: "Advanced MIDI synthesizer with 1000+ sounds for music creation.", isNew: false, amazonLink: "https://www.amazon.com/s?k=virtual+synthesizer+midi+vst&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 72, image: digitalAudioWorkstation, title: "Professional DAW Suite", price: "$399.99", originalPrice: "$499.99", rating: 4.9, reviews: 1567, description: "Complete professional audio production suite with unlimited tracks.", isNew: true, amazonLink: "https://www.amazon.com/s?k=professional+daw+music+studio&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 73, image: musicPlugin, title: "Premium Audio Plugin Bundle", price: "$199.99", originalPrice: "$299.99", rating: 4.6, reviews: 876, description: "Collection of 50+ professional audio plugins for mixing and mastering.", isNew: true, amazonLink: "https://www.amazon.com/s?k=audio+plugin+bundle+vst&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 74, image: djController, title: "Professional DJ Controller", price: "$449.99", originalPrice: "$599.99", rating: 4.8, reviews: 1234, description: "4-deck DJ controller with premium build quality and responsive pads.", isNew: true, amazonLink: "https://www.amazon.com/s?k=professional+dj+controller+deck&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 75, image: acousticGuitar, title: "Acoustic Guitar Professional", price: "$349.99", rating: 4.7, reviews: 1345, description: "Premium acoustic guitar with solid spruce top and mahogany body.", isNew: false, amazonLink: "https://www.amazon.com/s?k=professional+acoustic+guitar&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 76, image: electricGuitar, title: "Electric Guitar Premium", price: "$549.99", originalPrice: "$699.99", rating: 4.8, reviews: 1567, description: "Premium electric guitar with humbucker pickups and custom tuning.", isNew: true, amazonLink: "https://www.amazon.com/s?k=premium+electric+guitar&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 77, image: ukulele, title: "Soprano Ukulele Instrument", price: "$79.99", rating: 4.6, reviews: 876, description: "Hand-crafted soprano ukulele with nylon strings and natural sound.", isNew: false, amazonLink: "https://www.amazon.com/s?k=soprano+ukulele+professional&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 78, image: turntable, title: "Vinyl Turntable Record Player", price: "$249.99", originalPrice: "$349.99", rating: 4.7, reviews: 2134, description: "Premium turntable with USB output and Bluetooth connectivity.", isNew: true, amazonLink: "https://www.amazon.com/s?k=vinyl+turntable+record+player&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 79, image: vinylRecords, title: "Vinyl Records Collection Bundle", price: "$129.99", rating: 4.8, reviews: 1456, description: "Curated collection of 10 classic vinyl records from legendary artists.", isNew: false, amazonLink: "https://www.amazon.com/s?k=vinyl+records+collection+bundle&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 80, image: handmadeJewelry, title: "Handmade Jewelry Set", price: "$129.99", rating: 4.9, reviews: 1876, description: "Artisanal handmade jewelry collection with sterling silver settings.", isNew: false, amazonLink: "https://www.amazon.com/s?k=handmade+jewelry+set&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 81, image: craftedWoodArt, title: "Handcrafted Wooden Art Piece", price: "$199.99", originalPrice: "$299.99", rating: 4.7, reviews: 987, description: "Unique handcrafted wooden wall art with intricate details.", isNew: true, amazonLink: "https://www.amazon.com/s?k=handcrafted+wooden+art+decor&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 82, image: artisanalCandles, title: "Artisanal Scented Candles", price: "$49.99", rating: 4.8, reviews: 2345, description: "Hand-poured soy candles with natural fragrance and 60-hour burn time.", isNew: false, amazonLink: "https://www.amazon.com/s?k=artisanal+scented+candles+soy&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 83, image: handmadeLeatherBag, title: "Handmade Leather Bag", price: "$249.99", originalPrice: "$349.99", rating: 4.7, reviews: 1234, description: "Full-grain leather bag handcrafted by local artisans.", isNew: true, amazonLink: "https://www.amazon.com/s?k=handmade+leather+bag&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 84, image: craftedWoodArt, title: "Hand-Knitted Accessories Bundle", price: "$79.99", rating: 4.6, reviews: 876, description: "Cozy hand-knitted scarves, hats, and mittens from skilled artisans.", isNew: false, amazonLink: "https://www.amazon.com/s?k=hand+knitted+accessories+bundle&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 85, image: videoEditingSoftware, title: "Video Editing Software Suite", price: "$349.99", originalPrice: "$449.99", rating: 4.8, reviews: 1567, description: "Professional video editing suite with 4K support and AI effects.", isNew: true, amazonLink: "https://www.amazon.com/s?k=professional+video+editing+software&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 86, image: motionGraphicsPlugin, title: "Motion Graphics Plugin 4K", price: "$149.99", rating: 4.7, reviews: 1234, description: "Advanced motion graphics plugin with 3D capabilities and visual effects.", isNew: false, amazonLink: "https://www.amazon.com/s?k=motion+graphics+plugin+vst&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 87, image: stockVideoFootage, title: "Stock Video Footage Library", price: "$199.99", originalPrice: "$299.99", rating: 4.9, reviews: 2345, description: "Unlimited stock video clips in 4K resolution for creators.", isNew: true, amazonLink: "https://www.amazon.com/s?k=stock+video+footage+4k+library&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 88, image: videoTransitionPack, title: "Premium Video Transition Pack", price: "$79.99", rating: 4.6, reviews: 1456, description: "100+ professional video transitions and effects for seamless editing.", isNew: false, amazonLink: "https://www.amazon.com/s?k=video+transition+pack+effects&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 89, image: virtualCameraEffects, title: "Virtual Camera Effects Suite", price: "$129.99", originalPrice: "$179.99", rating: 4.7, reviews: 987, description: "Advanced virtual camera effects with AI-powered enhancement tools.", isNew: true, amazonLink: "https://www.amazon.com/s?k=virtual+camera+effects+software&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setLocation(`/search/${encodeURIComponent(searchInput)}`);
    }
  };
  
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Chat Assistant */}
      <ChatAssistant />
      {/* Navigation Overlay */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="itsiLL.store" className="h-10 w-10" />
            <span className="text-xl font-bold font-[family-name:--font-display] tracking-wider hidden sm:inline">
              itsiLL<span className="text-primary">.store</span>
            </span>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex flex-1 max-w-xs mx-2 md:mx-4">
            <div className="flex w-full gap-2 bg-white/5 border border-white/10 rounded-lg px-2 md:px-3 py-2 hover:border-white/20 transition">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search..."
                className="flex-1 bg-transparent text-white placeholder:text-zinc-500 focus:outline-none text-xs md:text-sm"
                data-testid="input-header-search"
              />
              <button
                type="submit"
                className="text-zinc-400 hover:text-white transition"
                data-testid="button-header-search"
              >
                <SearchIcon className="w-3 h-3 md:w-4 md:h-4" />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-2">
            <Link href="/how-to-guides">
              <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-pink-400 hover:bg-white/5 gap-2">
                <span className="hidden sm:inline">How-To Guides</span>
              </Button>
            </Link>
            <Link href="/admin/generate">
              <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-primary hover:bg-white/5 gap-2">
                <Zap className="w-4 h-4" />
                <span className="hidden sm:inline">Admin Tools</span>
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-background" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 px-4 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-white/10 hover:bg-white/20 text-white px-4 py-2 backdrop-blur-sm border border-white/10 rounded-full text-sm uppercase tracking-widest">
              Amazon Affiliate Deals
            </Badge>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-[family-name:--font-display] mb-6 leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              THE ILLEST <br/>
              <span className="text-primary drop-shadow-[0_0_30px_rgba(139,92,246,0.6)]">PRODUCTS</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              The hottest products on Amazon. Curated viral gadgets with AI-generated Sora 2 prompts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full shadow-[0_0_20px_rgba(139,92,246,0.4)]" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                Shop The Collection
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full backdrop-blur-sm">
                View Viral Videos <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Black Friday Mega Sale Section */}
      <section className="relative py-20 bg-gradient-to-br from-red-950 via-black to-black border-y border-red-900/50 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-red-600/20 hover:bg-red-600/30 text-red-400 px-4 py-2 border border-red-600/50 rounded-full text-sm uppercase tracking-widest font-bold">
                ⚡ Limited Time Only ⚡
              </Badge>
              <h2 className="text-5xl md:text-6xl font-bold font-[family-name:--font-display] mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-yellow-400 to-red-600 drop-shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                BLACK FRIDAY MEGASALE
              </h2>
              <p className="text-xl text-zinc-300 mb-4 max-w-2xl mx-auto">
                Massive discounts on the hottest viral tech. Save up to 70% on trending products.
              </p>
              <div className="flex justify-center gap-6 text-sm font-bold text-white">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🔥</span>
                  <span>SUPER DEALS</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⏰</span>
                  <span>LIMITED STOCK</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🚀</span>
                  <span>FAST SHIPPING</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Featured Discount Products - Carousel */}
          <BlackFridayCarousel />

          {/* Call to Action */}
          <div className="text-center">
            <Link href="/black-friday">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-red-600 to-yellow-600 hover:from-red-500 hover:to-yellow-500 text-black font-bold px-12 py-6 text-lg rounded-full shadow-[0_0_30px_rgba(220,38,38,0.4)]"
              >
                VIEW ALL BLACK FRIDAY DEALS ⬇️
              </Button>
            </Link>
            <p className="text-zinc-400 text-sm mt-4">Offer valid while supplies last. Prices subject to change.</p>
          </div>
        </div>
      </section>

      {/* How To Guides Promo Section */}
      <section className="relative py-20 bg-gradient-to-r from-purple-950 via-black to-pink-950 border-y border-purple-900/30 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 px-4 py-2 border border-purple-600/50 rounded-full text-sm uppercase tracking-widest font-bold">
                🛠️ Step-by-Step Builds
              </Badge>
              <h2 className="text-5xl md:text-6xl font-bold font-[family-name:--font-display] mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                Learn How To Build With Our Products
              </h2>
              <p className="text-xl text-zinc-300 mb-8 leading-relaxed">
                Professional setup guides with safety warnings. Learn to build a gaming battlestation, content creator setup, smart home, recording studio, and more. <strong>All guides include AI-generated instructions with disclaimers.</strong>
              </p>
              <Link href="/how-to-guides">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-12 py-6 text-lg rounded-full shadow-[0_0_30px_rgba(168,85,247,0.4)]"
                  data-testid="button-view-how-to"
                >
                  Explore Build Guides →
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Premium Brands Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-950 via-black to-purple-950 border-y border-blue-900/30 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 px-4 py-2 border border-blue-600/50 rounded-full text-sm uppercase tracking-widest font-bold">
                ⭐ Trusted Brands
              </Badge>
              <h2 className="text-5xl md:text-6xl font-bold font-[family-name:--font-display] mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-purple-400">
                Premium Brand Picks
              </h2>
              <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                The biggest names in tech. Shop genuine products with verified affiliate pricing.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {PREMIUM_BRANDS.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-50 group-hover:opacity-100 blur transition duration-300" />
                <div className="relative bg-black rounded-xl overflow-hidden p-5 h-full flex flex-col">
                  <div className="mb-3">
                    <h3 className="font-bold text-white mb-1 line-clamp-2 text-sm">{product.title}</h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">{product.description}</p>
                  </div>
                  <div className="mt-auto space-y-3">
                    <div className="flex flex-col gap-2">
                      <span className="text-2xl font-black text-blue-400">{product.price}</span>
                      {product.originalPrice && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">Was:</span>
                          <span className="text-lg font-bold text-zinc-400 line-through">{product.originalPrice}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400 text-xs">
                      <span>★★★★★</span>
                      <span className="text-zinc-500">({product.reviews.toLocaleString()})</span>
                    </div>
                    <Button 
                      onClick={() => window.open(product.amazonLink, '_blank')}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-lg py-2 text-sm"
                      data-testid={`button-premium-brand-${product.id}`}
                    >
                      Shop {product.title.split(' ')[0]}
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Banner */}
      <div className="bg-yellow-900/20 border-y border-yellow-600/30 text-yellow-600 py-3 px-4 text-center text-sm">
        <p>📢 <strong>Affiliate Disclosure:</strong> The Best Stuff To Buy is a participant in the Amazon Associates Program. As an Amazon Associate, we earn commissions from qualifying purchases made through our links. This does not affect your price.</p>
      </div>

      {/* Product Grid */}
      <section id="products" className="py-20 container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2 font-[family-name:--font-display]">Trending Now</h2>
            <p className="text-zinc-400">Top picks from this week's most shared content.</p>
          </div>
          <Button variant="link" className="text-primary hidden md:flex">
            View All Products <ChevronRight className="ml-1 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <ProductCard {...product} id={product.id} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Button variant="outline" className="w-full py-6 rounded-full border-white/10">
            View All Products
          </Button>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-b from-black to-black/80">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 px-4 py-2 border border-purple-600/50 rounded-full text-sm uppercase tracking-widest font-bold">
                📰 Trending Tech Culture
              </Badge>
              <h2 className="text-5xl md:text-6xl font-bold font-[family-name:--font-display] mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
                Latest Tech Blogs
              </h2>
              <p className="text-xl text-zinc-300 max-w-2xl mx-auto">
                In-depth guides, reviews, and viral tech trends that matter to creators and innovators.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {BLOG_POSTS.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 8) * 0.05 }}
                className="group relative cursor-pointer"
                onClick={() => setLocation(`/blog/${post.slug || post.id}`)}
                data-testid={`card-blog-${post.id}`}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-20 group-hover:opacity-40 blur transition duration-300" />
                <div className="relative bg-black/60 border border-white/5 rounded-lg overflow-hidden h-full flex flex-col hover:border-purple-600/50 transition">
                  <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 px-4 py-3 border-b border-white/5 flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-400 uppercase">{post.category}</span>
                    <span className="text-xs text-zinc-500">{post.readTime}</span>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-bold text-white text-sm mb-2 line-clamp-2 group-hover:text-purple-400 transition">{post.title}</h3>
                    <p className="text-xs text-zinc-400 mb-3 line-clamp-2 flex-1">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-zinc-500 pt-3 border-t border-white/5">
                      <span>{post.date}</span>
                      <span className="text-purple-400 group-hover:text-purple-300 transition">→</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/blog">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-12 py-6 rounded-full text-lg"
                data-testid="button-view-all-blogs"
              >
                View All 100+ Articles →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter / Footer */}
      <section className="py-20 border-t border-white/5 bg-black/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold font-[family-name:--font-display] mb-6">
            Don't Miss The Next <span className="text-primary">Viral Hit</span>
          </h2>
          <p className="text-zinc-400 mb-8 text-lg">
            Join 50,000+ futurists getting early access to the latest tech drops before they sell out.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <Button className="rounded-full px-8 py-3 bg-white text-black hover:bg-zinc-200 font-bold">
              Subscribe
            </Button>
          </form>
        </div>
      </section>

      <footer className="py-8 border-t border-white/5 text-center text-zinc-600 text-sm space-y-2">
        <p>© 2024 The Best Stuff To Buy. All rights reserved. Prices and availability subject to change.</p>
        <div className="space-y-1 text-xs text-zinc-500">
          <p><strong>Affiliate Disclosure:</strong> As an Amazon Associate, The Best Stuff To Buy earns from qualifying purchases. We may also earn commissions from other affiliate programs.</p>
          <p>All product links are affiliate links. Purchasing through them supports us at no additional cost to you.</p>
          <p><strong>FTC Compliance:</strong> We disclose when we earn commissions through affiliate partnerships. This does not influence our product recommendations.</p>
        </div>
      </footer>
    </div>
  );
}

function BlackFridayCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: false,
    slidesToScroll: 1,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  const discountProducts = PRODUCTS.filter(p => p.originalPrice);

  return (
    <div className="relative mb-8">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {discountProducts.map((product, index) => {
            const discount = Math.round(((parseFloat(product.originalPrice!.replace('$', '')) - parseFloat(product.price.replace('$', ''))) / parseFloat(product.originalPrice!.replace('$', ''))) * 100);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative group flex-shrink-0 w-full sm:w-1/2 lg:w-1/4"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-yellow-600 rounded-xl opacity-75 group-hover:opacity-100 blur transition duration-300" />
                <div className="relative bg-black rounded-xl overflow-hidden h-full">
                  {/* Discount Badge - Flashing Animation */}
                  <div className="absolute top-4 right-4 z-20 bg-gradient-to-br from-red-500 to-red-700 text-white font-bold py-2 px-3 rounded-lg text-center shadow-[0_0_15px_rgba(220,38,38,0.8)] animate-pulse">
                    <div className="text-lg font-black">SAVE</div>
                    <div className="text-3xl font-black">{discount}%</div>
                  </div>

                  {/* Product Image */}
                  <div className="relative aspect-square overflow-hidden bg-black/50">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-white mb-2 line-clamp-2 text-sm">{product.title}</h3>
                    <div className="flex flex-col gap-1 mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-red-400">{product.price}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded">Original Price:</span>
                        <span className="text-lg font-bold text-zinc-400 line-through">{product.originalPrice}</span>
                      </div>
                    </div>
                    <Button 
                      onClick={() => window.open(product.amazonLink, '_blank')}
                      className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold rounded-lg py-2 text-sm"
                      data-testid={`button-black-friday-buy-${product.id}`}
                    >
                      GET DEAL NOW
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Carousel Navigation */}
      <button
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 bg-red-600/80 hover:bg-red-500 disabled:bg-zinc-700 disabled:cursor-not-allowed p-2 rounded-full transition-all duration-200 shadow-lg"
        data-testid="carousel-prev-button"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={scrollNext}
        disabled={!canScrollNext}
        className="absolute -right-6 top-1/2 -translate-y-1/2 z-20 bg-red-600/80 hover:bg-red-500 disabled:bg-zinc-700 disabled:cursor-not-allowed p-2 rounded-full transition-all duration-200 shadow-lg"
        data-testid="carousel-next-button"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
