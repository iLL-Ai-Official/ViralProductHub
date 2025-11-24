import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, AlertTriangle, Zap, AlertCircle, ChevronDown } from "lucide-react";
import { useLocation } from "wouter";
import howToBg from '@assets/generated_images/neon_graffiti_urban_background.png';
import { useState } from "react";

interface SubSubStep {
  title: string;
  description: string;
}

interface SubStep {
  title: string;
  description: string;
  details?: SubSubStep[];
}

interface Step {
  title: string;
  description: string;
  substeps: SubStep[];
  timeEstimate?: string;
}

interface HowToGuide {
  id: number;
  title: string;
  category: string;
  rating: number;
  reviews: number;
  difficulty: string;
  timeToComplete: string;
  products: Array<{ name: string; id: number; price: string }>;
  steps: Step[];
  safetyWarnings: string[];
  aiDisclaimer: string;
  costEstimate: string;
  overview: string;
}

const HOW_TO_GUIDES: HowToGuide[] = [
  {
    id: 1,
    title: "Build a Professional Content Creator Setup",
    category: "STREAMING",
    rating: 4.9,
    reviews: 2345,
    difficulty: "INTERMEDIATE",
    timeToComplete: "2-3 hours",
    overview: "Create a cinematic streaming setup with professional lighting, crystal-clear audio, and high-definition video capture. Perfect for streamers, podcasters, and content creators.",
    products: [
      { name: "8K Webcam Ultra", id: 16, price: "$199.99" },
      { name: "Professional Ring Light 4K", id: 14, price: "$99.99" },
      { name: "Condenser Microphone Pro", id: 17, price: "$129.99" },
      { name: "Monitor Light Bar AI", id: 18, price: "$89.99" },
      { name: "USB Hub 7-Port Pro", id: 19, price: "$34.99" },
      { name: "XLR Cable Bundle Pro", id: 33, price: "$39.99" },
    ],
    steps: [
      {
        title: "Phase 1: Lighting Setup & Positioning",
        description: "Establish professional three-point lighting for optimal on-camera appearance",
        timeEstimate: "45 minutes",
        substeps: [
          {
            title: "Mount Ring Light (Primary Key Light)",
            description: "Install the main light source above your monitor",
            details: [
              { title: "Positioning", description: "Mount at 45° angle, approximately 24 inches away from your face. Adjust height so it's slightly above eye level when you're seated." },
              { title: "Power & Connection", description: "Connect to power outlet via surge protector. Use power switch to turn on/off (don't use extension cords longer than 6 feet to avoid voltage drop)." },
              { title: "Orientation Check", description: "Verify the ring light faces directly toward your face and is centered with your monitor. Ensure it's stable and won't rotate during streaming." },
            ]
          },
          {
            title: "Position Monitor Light Bar (Fill Light)",
            description: "Install secondary lighting on monitor for ambient fill",
            details: [
              { title: "Placement", description: "Mount on top edge of monitor, centered above the screen. This creates a secondary light source that fills shadows on your face." },
              { title: "Mounting Method", description: "Use adhesive mount or monitor clamp. Test stability by gently pushing - should not wobble or shift." },
              { title: "Cable Management", description: "Route USB cable down behind monitor stand to maintain clean appearance on camera." },
            ]
          },
          {
            title: "Calibrate Lighting Temperature",
            description: "Adjust color temperature for balanced appearance",
            details: [
              { title: "Ring Light Settings", description: "Set to 5500K (daylight color temperature). This prevents your face from appearing too orange or too blue on camera." },
              { title: "Monitor Bar Adjustment", description: "Match monitor bar color temperature to ring light. Use software settings to synchronize both lights." },
              { title: "Test Appearance", description: "Turn on OBS or streaming software and preview your video feed. Skin tone should appear natural with balanced highlights and shadows." },
            ]
          },
        ]
      },
      {
        title: "Phase 2: Webcam Installation & Configuration",
        description: "Install and optimize your primary video capture device",
        timeEstimate: "30 minutes",
        substeps: [
          {
            title: "Mount Webcam on Monitor",
            description: "Position your video capture device at optimal angle",
            details: [
              { title: "Placement Height", description: "Mount on monitor bezel, centered with screen. Webcam lens should be at eye level when you're sitting. This creates the most flattering camera angle." },
              { title: "Angle Adjustment", description: "Slightly tilt webcam downward (3-5 degrees). Avoid pointing straight down or up as both distort facial features." },
              { title: "Stability Test", description: "Mount firmly using included clip or adhesive. Verify no shake or drift when tapping monitor." },
            ]
          },
          {
            title: "Connect Webcam to Computer",
            description: "Establish stable video connection",
            details: [
              { title: "USB Connection", description: "Connect USB cable to computer USB 3.0 port for lowest latency. Avoid USB hubs if possible for direct connection." },
              { title: "Driver Installation", description: "Windows/Mac will auto-detect. Wait for notification that device is ready before opening streaming software." },
              { title: "Focus Adjustment", description: "Use camera software to auto-focus on your face. Test by moving closer and farther from camera - focus should adjust quickly." },
            ]
          },
          {
            title: "Optimize Camera Settings",
            description: "Configure video resolution and frame rate",
            details: [
              { title: "Resolution", description: "Set to 1080p at 60fps for smooth, high-quality streaming. Lower resolution/fps if your internet upload speed is below 5 Mbps." },
              { title: "Exposure Control", description: "Use auto-exposure initially. If image is too bright/dark, manually adjust exposure in software to achieve proper brightness." },
              { title: "White Balance", description: "Set white balance to 'daylight' (5500K) to match your ring light color temperature for consistent colors." },
            ]
          },
        ]
      },
      {
        title: "Phase 3: Audio System Setup",
        description: "Install professional-grade microphone and audio equipment",
        timeEstimate: "45 minutes",
        substeps: [
          {
            title: "Connect Microphone to Audio Interface",
            description: "Establish high-quality audio input chain",
            details: [
              { title: "XLR Cable Connection", description: "Connect microphone XLR output to audio interface XLR input using balanced XLR cables. This provides noise rejection over long cable runs." },
              { title: "Cable Management", description: "Route cable away from power cables and electronics to prevent electromagnetic interference. Use cable ties every 12 inches to keep organized." },
              { title: "Connector Verification", description: "Ensure all connectors are fully inserted until they click. Loose connections cause intermittent audio dropouts." },
            ]
          },
          {
            title: "Position Microphone & Pop Filter",
            description: "Mount microphone at optimal distance and angle",
            details: [
              { title: "Mic Distance", description: "Position 6 inches from your mouth on the desk. This distance prevents plosives (harsh 'P' and 'B' sounds) while capturing clear speech." },
              { title: "Pop Filter Installation", description: "Mount pop filter between microphone and mouth, 2 inches away. This foam screen reduces plosive sounds and wind noise." },
              { title: "Height Adjustment", description: "Position microphone so the mesh grill is at mouth level. Angle microphone 45 degrees away to reduce plosive impact on diaphragm." },
            ]
          },
          {
            title: "Connect Audio Interface to Computer",
            description: "Establish stable audio data connection",
            details: [
              { title: "USB 3.0 Connection", description: "Connect audio interface to computer's USB 3.0 port using quality USB cable. USB 3.0 provides sufficient bandwidth for low-latency audio." },
              { title: "Power Connection", description: "Plug audio interface power supply into surge protector. Allow 30 seconds for interface to initialize before opening streaming software." },
              { title: "Driver Installation", description: "Install manufacturer's audio drivers from website. Restart computer after installation for drivers to fully integrate." },
            ]
          },
          {
            title: "Configure Audio Levels",
            description: "Set proper input and output levels",
            details: [
              { title: "Input Gain", description: "Speak normally at your microphone. Adjust input gain so peak levels reach -6dB on interface meters. This prevents distortion while maintaining clear signal." },
              { title: "Software Settings", description: "In streaming software, set audio interface as default input device. Test microphone levels and adjust in software if needed." },
              { title: "Monitor Audio", description: "Put on headphones and enable monitoring. Verify no background noise, hum, or other artifacts before going live." },
            ]
          },
        ]
      },
      {
        title: "Phase 4: USB Hub & Power Management",
        description: "Connect and distribute power to all peripherals",
        timeEstimate: "20 minutes",
        substeps: [
          {
            title: "Calculate Power Requirements",
            description: "Verify USB hub can handle all devices",
            details: [
              { title: "Device Power Draw", description: "Ring light: 15W, Webcam: 5W, Monitor bar: 10W, Microphone: 3W. Total: 33W. Ensure USB hub power supply is rated for at least 60W." },
              { title: "Port Allocation", description: "USB hub needs minimum 4 ports for: webcam, audio interface, microphone USB adapter (if applicable), and room for future expansion." },
              { title: "Hub Specifications", description: "Use powered USB 3.0 hub, not unpowered. Unpowered hubs cannot supply sufficient power to all devices." },
            ]
          },
          {
            title: "Connect All Devices to Hub",
            description: "Establish centralized power and data distribution",
            details: [
              { title: "Device Connection Order", description: "Connect devices one at a time: first audio interface, then webcam, then microphone. This allows OS to properly recognize each device." },
              { title: "Verification", description: "Each device should show as 'connected' in Device Manager. No warning symbols or question marks." },
              { title: "Cable Organization", description: "Use velcro cable ties to bundle cables together neatly. Label each cable for easy identification during troubleshooting." },
            ]
          },
          {
            title: "Plug Hub into Surge Protector",
            description: "Connect power and verify all devices initialize",
            details: [
              { title: "Power Connection", description: "Connect USB hub power supply to surge protector (not directly to wall outlet). This protects equipment from power surges." },
              { title: "LED Indicators", description: "All devices should show green/blue LED indicators. If any device has red light or no light, check connection and reinstall drivers." },
              { title: "Final Test", description: "Open streaming software and verify all devices are detected and functioning properly." },
            ]
          },
        ]
      },
      {
        title: "Phase 5: Software Configuration & Testing",
        description: "Configure streaming software and perform final tests",
        timeEstimate: "30 minutes",
        substeps: [
          {
            title: "Configure Streaming Software (OBS/StreamLabs)",
            description: "Set up camera and audio sources",
            details: [
              { title: "Video Source", description: "Add video capture device and select your 8K webcam. Set resolution to 1080p and frame rate to 60fps in source settings." },
              { title: "Audio Source", description: "Add audio input and select your audio interface as input device. Set audio mixer channel to -10dB to leave headroom." },
              { title: "Source Arrangement", description: "Position camera source in center of canvas. Adjust size to fill frame without distortion (use 16:9 aspect ratio)." },
            ]
          },
          {
            title: "Optimize Lighting & Camera Settings",
            description: "Fine-tune visual appearance for streaming",
            details: [
              { title: "Brightness Check", description: "In preview, your face should have even lighting with slight shadows on one side (creates depth). Highlights should not be blown out (overexposed)." },
              { title: "Background Lighting", description: "Position monitor light bar so it evenly illuminates background behind you. This creates professional-looking depth." },
              { title: "Skin Tone Adjustment", description: "Skin tones should appear natural with warm undertones (no blue or green cast). Adjust color temperature if needed." },
            ]
          },
          {
            title: "Perform Audio Quality Test",
            description: "Verify microphone quality and levels",
            details: [
              { title: "Audio Recording", description: "Record 30-second test of yourself speaking at normal volume. Playback and check for clarity, background noise, and audio artifacts." },
              { title: "Level Verification", description: "During speech, audio meters should peak at -6dB to -3dB. If hitting -1dB or louder, reduce input gain to prevent distortion." },
              { title: "Background Noise Check", description: "Record 10 seconds of silence. Should hear minimal room tone or fan noise. If excessive, identify and eliminate noise sources." },
            ]
          },
          {
            title: "Live Test Stream",
            description: "Do a dry run before going live to audience",
            details: [
              { title: "Private Stream Test", description: "Stream to private test channel on YouTube or Twitch (not publicly visible). Run for 5-10 minutes while speaking and moving." },
              { title: "Video Quality Check", description: "Watch recorded stream to verify video is sharp, well-lit, and smooth (no stuttering). Audio should be clear with no distortion." },
              { title: "Equipment Performance", description: "Monitor CPU usage (should be under 70%), GPU usage, and network stability. Any issues indicate need for optimization." },
            ]
          },
        ]
      },
    ],
    safetyWarnings: [
      "Do not look directly at ring light for extended periods - can cause eye strain and temporary vision spots",
      "Ring light can reach 120°F - do not touch during operation. Allow 15 minutes cooling time before handling",
      "Ensure all cables are secured under desk or behind furniture to prevent tripping hazards",
      "Keep electrical equipment at least 2 feet away from water, beverages, or moisture sources",
      "All power cords must use surge protectors - never connect directly to wall outlets",
      "Check USB hub power rating matches total device power draw - underpowered hubs cause device failures",
      "Do not unplug/replug devices while streaming - can cause audio/video dropouts or equipment damage",
      "Take 15-minute breaks every 2 hours to prevent eye strain from ring light and monitor",
      "Ensure adequate ventilation around all equipment - heat buildup can damage electronics",
      "Regularly inspect cables for damage, cracks, or exposed wires - replace immediately if found",
    ],
    aiDisclaimer: "⚠️ This guide was generated by AI. Always consult professional lighting and audio guides. Test all equipment for 2-3 hours before going live to ensure reliability.",
    costEstimate: "$593.85",
  },
  {
    id: 2,
    title: "Ultimate Gaming & Streaming Battlestation",
    category: "GAMING",
    rating: 4.8,
    reviews: 1876,
    difficulty: "ADVANCED",
    timeToComplete: "4-5 hours",
    overview: "Build a competition-grade gaming setup with ergonomic seating, ultra-responsive input devices, and streaming-ready layout. Engineered for 12+ hour sessions.",
    products: [
      { name: "RGB Mechanical Keyboard", id: 12, price: "$159.99" },
      { name: "RGB Gaming Mouse Pro", id: 37, price: "$59.99" },
      { name: "RGB Gaming Chair Elite", id: 25, price: "$349.99" },
      { name: "Quantum Cooling Pad", id: 29, price: "$79.99" },
      { name: "Professional Phone Gimbal", id: 7, price: "$149.00" },
      { name: "Mini 4K Drone Pro", id: 26, price: "$299.00" },
    ],
    steps: [
      {
        title: "Phase 1: Gaming Chair Assembly & Ergonomic Setup",
        description: "Assemble gaming chair and configure for proper posture during extended sessions",
        timeEstimate: "1 hour",
        substeps: [
          {
            title: "Unbox and Organize Components",
            description: "Prepare chair parts for assembly",
            details: [
              { title: "Inventory Check", description: "Lay out all parts: base with wheels, pneumatic cylinder, armrests, backrest, seat cushion, lumbar pillow. Verify nothing is damaged." },
              { title: "Assembly Area", description: "Clear 8x8 foot space. Place base on floor with wheels. Ensure hard, flat surface (not carpet) for stability checks." },
              { title: "Tool Preparation", description: "Gather Allen wrench (included), screwdriver. Review instruction manual for assembly sequence and torque specifications." },
            ]
          },
          {
            title: "Assemble Chair Structure",
            description: "Build frame and install components",
            details: [
              { title: "Install Pneumatic Cylinder", description: "Insert cylinder into base cup with gentle twisting motion. It should sit flush with no gaps. Apply light downward pressure - should not push in further." },
              { title: "Mount Seat Cushion", description: "Place seat onto cylinder and secure with bolts (usually 4 bolts). Use Allen wrench and tighten in X-pattern (opposite corners) for even pressure. Final torque: 1/4 inch bolts = 8-10 ft-lbs." },
              { title: "Attach Backrest", description: "Align backrest with seat attachment points. Insert bolts and tighten evenly. Backrest should recline smoothly without creaking." },
            ]
          },
          {
            title: "Install Lumbar Support & Armrests",
            description: "Add comfort features for extended gaming",
            details: [
              { title: "Lumbar Pillow Positioning", description: "Place lumbar pillow at lower back, approximately 4 inches above seat. Velcro strips should adhere firmly. Pillow should contact spine without pushing ribs forward." },
              { title: "Armrest Installation", description: "Install armrests at same height as desk surface. Armrests should support forearms without forcing shoulders up (tension). Height should allow 90-degree elbow bend." },
              { title: "Stability Verification", description: "Sit in chair and rock gently - no squeaking or shifting. Recline mechanism should move smoothly with no grinding sounds." },
            ]
          },
          {
            title: "Optimize Seating Position at Desk",
            description: "Configure chair height and position for gaming",
            details: [
              { title: "Seat Height Adjustment", description: "Adjust pneumatic cylinder so thighs are parallel to floor when seated. Feet should rest flat on ground or footrest. Adjust desk height to 28-30 inches." },
              { title: "Recline Angle", description: "For gaming, recline 100-110 degrees (slightly back from vertical). For streaming/work, recline 85-90 degrees (more upright). Lumbar support should always contact lower back." },
              { title: "Armrest Height", description: "Position armrests so elbows are at 90-degree angle when holding keyboard. Armrests should support about 30% of arm weight." },
              { title: "Footrest Position", description: "Feet should rest flat on floor or gaming footrest. Knees should be at approximately 90-degree angle. Adjust chair height if feet dangle." },
            ]
          },
        ]
      },
      {
        title: "Phase 2: Input Devices Setup (Keyboard & Mouse)",
        description: "Install and configure responsive gaming input devices",
        timeEstimate: "45 minutes",
        substeps: [
          {
            title: "Mechanical Keyboard Installation",
            description: "Set up competitive-grade keyboard",
            details: [
              { title: "Connection Type", description: "Connect via USB port directly to computer or USB hub (not extension cable). Mechanical keyboards often have high polling rate (1000Hz) requiring direct connection." },
              { title: "Driver Installation", description: "Download manufacturer drivers from website. Install drivers before connecting keyboard. Once connected, wait for auto-detection and configuration." },
              { title: "Position on Desk", description: "Place keyboard at same height as armrests. Keyboard should be directly in front of you, not angled. Wrist rest should align with keyboard edge." },
            ]
          },
          {
            title: "Configure Keyboard Settings",
            description: "Optimize keyboard response for gaming",
            details: [
              { title: "Polling Rate", description: "Set to maximum 1000Hz (1ms response time) for competitive gaming. Lower polling rates (125Hz, 250Hz) add latency and reduce responsiveness." },
              { title: "Backlighting", description: "Set backlighting to desired color/brightness. For long sessions, use lower brightness (10-30%) to reduce eye strain. Auto-dim during day/night." },
              { title: "Macro Keys", description: "Program macro keys in manufacturer software for commonly-used game actions. Test macros in game before competitive play." },
            ]
          },
          {
            title: "Gaming Mouse Setup & Calibration",
            description: "Install and fine-tune mouse for precision gaming",
            details: [
              { title: "Connection Setup", description: "Connect via USB receiver or 2.4GHz wireless dongle. Place receiver within 6 feet of mouse. If using 2.4GHz, position receiver on desk (not under desk) for best signal." },
              { title: "DPI Configuration", description: "Most competitive gamers use 800-1200 DPI. Set to preferred DPI in manufacturer software. Verify DPI indicator light responds when changing settings." },
              { title: "Polling Rate Setting", description: "Configure to 1000Hz polling rate (1ms response). Enable any 'gaming mode' or 'performance mode' in software for lowest latency." },
            ]
          },
          {
            title: "Position Mouse for Optimal Comfort",
            description: "Establish ergonomic mouse positioning",
            details: [
              { title: "Height & Distance", description: "Mouse pad should be at same height as keyboard. Position 4-6 inches to the right of keyboard (or left if left-handed). Wrist should be straight, not bent." },
              { title: "Mouse Pad Size", description: "Use large mousepad (minimum 12x10 inches) for consistent tracking. Surface should be hard, non-skid material (not cloth - friction varies with humidity)." },
              { title: "Grip Testing", description: "Hold mouse with light grip - finger and wrist should be relaxed. Palm grip, claw grip, and fingertip grip are all valid - use whichever feels natural." },
            ]
          },
        ]
      },
      {
        title: "Phase 3: Thermal Management (Cooling Pad)",
        description: "Install cooling system to prevent thermal throttling",
        timeEstimate: "30 minutes",
        substeps: [
          {
            title: "Unbox and Inspect Cooling Pad",
            description: "Prepare cooling pad for installation",
            details: [
              { title: "Component Check", description: "Verify cooling pad, power cable, and cooling medium. Most pads use air circulation; some use water circulation (check specifications)." },
              { title: "Surface Inspection", description: "Cooling pad bottom should be smooth with no debris. Wipe with dry cloth if dusty. Verify fan/pump spins freely by hand (before powering on)." },
              { title: "Safety Check", description: "Verify power cable has no cracks or exposed wires. 3-prong plug should be intact. Check voltage rating matches outlet (usually 100-240V universal)." },
            ]
          },
          {
            title: "Position Under Laptop",
            description: "Install cooling pad at optimal angle",
            details: [
              { title: "Laptop Placement", description: "Place laptop directly on cooling pad surface. If pad is angled, ensure keyboard area is higher than screen for comfortable typing angle." },
              { title: "Vent Clearance", description: "Verify laptop's intake vents (usually bottom or sides) make full contact with cooling pad. No gaps allowed - gaps reduce cooling efficiency by 30-40%." },
              { title: "Cable Management", description: "Route power cable to outlet. Use cable tie to secure cable and prevent tripping hazard. Ensure cable is not under laptop weight (creates damage risk)." },
            ]
          },
          {
            title: "Power On & Monitor Temperature",
            description: "Activate cooling and verify thermal performance",
            details: [
              { title: "Startup Procedure", description: "Connect to power outlet. LED indicator should illuminate (usually green or blue). Listen for fan noise - should be noticeable but not deafening." },
              { title: "Temperature Check", description: "Open system monitor or thermal software. Note initial CPU/GPU temperature. After 5 minutes of cooling pad operation, temperature should drop 5-15°C depending on starting point." },
              { title: "Fan Speed Adjustment", description: "Most cooling pads have adjustable fan speed. For gaming, set to high (near maximum). For general use, medium speed is adequate." },
            ]
          },
          {
            title: "Monitor During Gaming Session",
            description: "Track thermal performance during extended play",
            details: [
              { title: "Temperature Monitoring", description: "Use HWiNFO or similar software to monitor CPU/GPU temperature during gaming. Optimal range: CPU 70-85°C, GPU 70-85°C. If exceeding 90°C, thermal throttling may occur." },
              { title: "Performance Impact", description: "If game frame rate drops unexpectedly, check temperature - thermal throttling reduces clock speed to cool processor. Adjust fan speed or reduce game settings if needed." },
              { title: "Maintenance Schedule", description: "Clean cooling pad surface weekly with dry cloth to remove dust accumulation. Dust buildup reduces cooling efficiency by 5-10% per week." },
            ]
          },
        ]
      },
      {
        title: "Phase 4: Phone Gimbal & Drone Setup for Content",
        description: "Install camera equipment for streaming overlay and cinematic transitions",
        timeEstimate: "1 hour",
        substeps: [
          {
            title: "Assemble Phone Gimbal",
            description: "Build stabilized phone mounting system",
            details: [
              { title: "Mount Assembly", description: "Attach phone clip to gimbal arm. Ensure clip can securely hold your phone model (test by gently pulling). Mounting plate should be adjustable for different phone sizes." },
              { title: "Balance Calibration", description: "Mount phone and power on gimbal. Use balancing knobs to adjust so phone doesn't tilt when gimbal is horizontal. Proper balance reduces vibration and stuttering." },
              { title: "Stabilization Activation", description: "Power on gimbal and wait for motors to initialize (usually 10-15 seconds). 3-axis gimbal (roll, pitch, yaw) should smoothly stabilize phone movement." },
            ]
          },
          {
            title: "Position Phone Gimbal on Stream Desk",
            description: "Mount for on-camera gameplay recording",
            details: [
              { title: "Placement Location", description: "Position phone gimbal 6-12 inches away from keyboard, angled down toward keyboard. Phone should capture hands on keyboard and partial face for reaction cam." },
              { title: "Height Adjustment", description: "Phone screen should be at approximately 45-degree angle downward from horizontal. This angle captures keyboard and your hands without seeing up your nose." },
              { title: "Stability Test", description: "Tap desk near gimbal - phone should stabilize after movement stops within 1 second. No lag or oscillation should occur." },
            ]
          },
          {
            title: "Mini Drone Setup & Positioning",
            description: "Configure drone for cinematic transitions and overlays",
            details: [
              { title: "Unbox & Inspect", description: "Check all propellers are intact and secure. Verify batteries are fully charged (usually 2-3 hour charge time). Test propeller spin before first flight." },
              { title: "Calibration", description: "Connect to phone app and go through calibration wizard. Compass and gyroscope must calibrate correctly for stable flight. Repeat calibration if in new location." },
              { title: "Desk Placement", description: "Position drone on stable surface on desk, away from edge. Keep 2-3 feet clearance from monitor and ring lights. Drone should be visible in camera frame." },
            ]
          },
          {
            title: "Integrate into Streaming Software",
            description: "Add phone gimbal and drone feeds as camera sources",
            details: [
              { title: "Additional Camera Source", description: "In streaming software (OBS/StreamLabs), add phone gimbal phone as second camera source. Position as small overlay in corner of stream (20-30% of screen)." },
              { title: "Scene Transitions", description: "Create broadcast transitions: start with main gameplay, switch to phone gimbal view for reaction cam during intense moments, back to main view." },
              { title: "Audio Isolation", description: "Disable audio from phone gimbal/drone feeds - only use main microphone audio to avoid echo and feedback." },
            ]
          },
        ]
      },
      {
        title: "Phase 5: RGB Lighting Synchronization & Final Testing",
        description: "Sync all RGB components and perform competitive testing",
        timeEstimate: "1 hour",
        substeps: [
          {
            title: "Identify RGB Components",
            description: "Locate all devices with RGB capability",
            details: [
              { title: "Inventory Check", description: "RGB Mechanical Keyboard, RGB Gaming Mouse, RGB Gaming Chair (if equipped), cooling pad LEDs, any monitor backlighting. Note manufacturer for each." },
              { title: "Software Requirements", description: "Research software for each device: keyboard software from manufacturer A, mouse software from manufacturer B, chair software from manufacturer C, etc." },
              { title: "Installation Priority", description: "Install software in this order: motherboard RGB controller (if applicable), then peripheral manufacturer software. This prevents conflicts." },
            ]
          },
          {
            title: "Configure Individual RGB Profiles",
            description: "Set up lighting for each device",
            details: [
              { title: "Color Scheme", description: "Choose consistent color theme across devices (e.g., purple gradient, cyan-pink, single color). This creates unified aesthetic for streaming." },
              { title: "Brightness Levels", description: "For gaming, use maximum brightness for visual impact. For 8+ hour sessions, use 60-70% brightness to reduce eye strain. Create two profiles: 'Gaming' and 'Streaming'." },
              { title: "Effect Selection", description: "Choose between static color, breathing, pulsing, or reactive effects. For competitive gaming, avoid distracting effects. For streaming overlays, use subtle breathing effect." },
            ]
          },
          {
            title: "Synchronize Across Devices",
            description: "Link RGB systems for unified control",
            details: [
              { title: "Unified Software", description: "Some manufacturers (CORSAIR, ASUS RGB Fusion, RAZER Synapse) have unified software that controls multiple devices. Install and link all RGB devices through this hub." },
              { title: "Manual Synchronization", description: "If unified software unavailable, manually set same color/effect on each device. Take note of exact color values (RGB hex codes) for consistency." },
              { title: "Profile Saving", description: "Save RGB profiles with names: 'CompetitiveGaming' (minimal lighting for focus), 'StreamingSetup' (maximum visual impact), 'NightMode' (low brightness)." },
            ]
          },
          {
            title: "Competitive Performance Testing",
            description: "Verify setup meets gaming demands",
            details: [
              { title: "Latency Check", description: "Test input latency: keyboard should register key presses within 5ms of physical press, mouse within 8ms. Use online latency test tool in game engine." },
              { title: "Frame Rate Stability", description: "Run demanding game for 30 minutes. Frame rate should maintain 60+ FPS consistently (no dips below 55 FPS). Monitor CPU/GPU temperatures - should stay below 85°C." },
              { title: "Extended Session Test", description: "Play for 4+ hours with setup fully configured. Evaluate: chair comfort (no back pain after 4 hours), keyboard responsiveness (no key jamming), mouse precision (tracking consistent), thermal performance." },
              { title: "Streaming Compatibility", description: "Record 30-minute stream with phone gimbal and drone feeds active. Verify no lag, audio/video sync issues, or dropped frames during transmission." },
            ]
          },
        ]
      },
    ],
    safetyWarnings: [
      "Gaming chairs with pneumatic cylinders can malfunction - never lean back more than 120 degrees or place excessive weight on backrest",
      "Mechanical keyboards have exposed switches - avoid spilling liquids. If spill occurs, immediately unplug and allow 48 hours drying time",
      "Cooling pads can reach 90-100°F - do not use with skin directly (use cloth barrier). Do not leave running unattended for more than 4 hours",
      "Gaming mouse has fast-moving sensors - do not stare directly into optical sensor (can cause temporary eye damage like laser pointers)",
      "Drones have spinning propellers - keep hands, hair, and loose clothing away. Never operate indoors without propeller guards installed",
      "Phone gimbal rotating parts can pinch fingers - keep fingers clear during operation. Ensure phone is securely clamped before movement.",
      "Mechanical keyboards have sprung keys - fingers can get pinched between keycap and switch. Children should be supervised.",
      "Take breaks every 2 hours during gaming sessions to prevent repetitive strain injury (RSI), eye strain, and blood clots from prolonged sitting",
      "Ensure desk can support total weight of gaming chair, cooling pad, desk equipment (minimum 200 lbs capacity). Weak desks cause collapse risk.",
      "Check cooling pad daily for power cord damage or loose connections - electrical hazard if exposed wires present",
    ],
    aiDisclaimer: "⚠️ This guide was generated by AI. Consult ergonomic specialists for proper gaming setup. Test all equipment for 4+ hours before competitive play to ensure reliability.",
    costEstimate: "$1,098.96",
  },
  {
    id: 3,
    title: "Smart Home Automation Hub Setup",
    category: "SMART HOME",
    rating: 4.7,
    reviews: 1543,
    difficulty: "BEGINNER",
    timeToComplete: "1-2 hours",
    overview: "Connect and automate all smart home devices through central hub. Control lighting, door locks, temperature, and security from single app interface.",
    products: [
      { name: "Smart Home Hub", id: 39, price: "$99.99" },
      { name: "Smart Door Lock Biometric", id: 42, price: "$249.99" },
      { name: "Air Quality Monitor", id: 36, price: "$89.99" },
      { name: "Smart Desk Lamp AI", id: 24, price: "$79.99" },
      { name: "Multi-Device Charging Station", id: 11, price: "$39.99" },
    ],
    steps: [
      {
        title: "Phase 1: Smart Home Hub Initialization",
        description: "Set up central control hub and connect to network",
        timeEstimate: "20 minutes",
        substeps: [
          {
            title: "Unbox Hub & Check Components",
            description: "Prepare hub for network connection",
            details: [
              { title: "Inventory Items", description: "Smart hub, power cable (USB-C or standard plug), Ethernet cable (optional), quick start guide, and warranty card." },
              { title: "Physical Inspection", description: "Check for damage, cracks in casing, or loose internal components. Power on briefly to verify LED indicator works." },
              { title: "Placement Location", description: "Choose central location in home (living room, bedroom, or kitchen). Hub should be within 30 feet of all smart devices for proper WiFi/Zigbee range." },
            ]
          },
          {
            title: "Position Hub in Home",
            description: "Install hub at optimal location for network coverage",
            details: [
              { title: "Height Placement", description: "Mount hub at 3-4 feet height on wall shelf or table. Avoid placing directly on floor (reduces wireless signal range). Do not place in cabinet or closed space." },
              { title: "Distance from Obstacles", description: "Keep hub at least 2 feet away from metal objects (file cabinets, appliances) which block wireless signals. Avoid placement behind water pipes or in bathrooms." },
              { title: "Ventilation", description: "Ensure 6 inches clearance on all sides for air circulation. Hub generates minimal heat but needs airflow for longevity." },
            ]
          },
          {
            title: "Connect to Power & Network",
            description: "Establish internet and power connections",
            details: [
              { title: "Power Connection", description: "Plug hub into power outlet using surge protector. LED should illuminate within 30 seconds indicating power-on sequence starting." },
              { title: "WiFi Connection", description: "Hub will broadcast its own WiFi network or wait for mobile app connection. Using app, select your home WiFi network and enter password. Hub connects within 2-3 minutes." },
              { title: "LED Status Indicator", description: "Once connected to WiFi, LED should change from blinking to solid color (usually blue or green depending on manufacturer). Solid LED = ready for device pairing." },
            ]
          },
          {
            title: "Create Account & Install App",
            description: "Set up mobile app for remote control",
            details: [
              { title: "App Download", description: "Download manufacturer's official app from App Store or Google Play. Ensure downloading from official publisher, not 3rd-party source." },
              { title: "Account Creation", description: "Create account with email address and secure password (minimum 12 characters with uppercase, numbers, symbols). This password will secure all your home automation." },
              { title: "Hub Registration", description: "In app, go to 'Add Device' and select 'Add Hub'. Scan QR code on hub or enter hub ID manually. App will auto-discover hub on WiFi within 60 seconds." },
              { title: "Network Security Setup", description: "In app settings, enable two-factor authentication. This protects your home from unauthorized remote access." },
            ]
          },
        ]
      },
      {
        title: "Phase 2: Smart Door Lock Installation",
        description: "Install biometric-enabled door lock for keyless entry",
        timeEstimate: "45 minutes",
        substeps: [
          {
            title: "Prepare Door for Lock Installation",
            description: "Measure and prepare entry door for new lock",
            details: [
              { title: "Current Lock Removal", description: "Using screwdriver, remove existing deadbolt lock. Remove 2-4 bolts securing lock to door frame. Save hardware for disposal. Clean door hole area of debris." },
              { title: "Height Measurement", description: "Smart locks must install at 36-48 inches from floor (standard deadbolt height). Measure from floor and mark installation height with pencil." },
              { title: "Door Preparation", description: "If installing on new door, drill 2.125-inch hole at measured height. Use hole template provided in lock kit to ensure precision. Clean out wood/metal shavings." },
            ]
          },
          {
            title: "Install Smart Lock Interior Components",
            description: "Mount lock mechanism inside door",
            details: [
              { title: "Mounting Plate Installation", description: "Insert mounting plate through door hole from inside. Ensure plate sits flush against interior door face with no gaps. Secure with provided bolts - tighten evenly." },
              { title: "Actuator Installation", description: "Attach actuator arm to mounting plate. Actuator rotates deadbolt when lock engages/disengages. Ensure smooth rotation through full 90-degree range." },
              { title: "Battery Compartment", description: "Install 4 AA batteries into battery housing (typically installed on interior side). Verify battery contacts are clean. Replace with high-quality alkaline batteries (lithium batteries last 2x longer)." },
            ]
          },
          {
            title: "Install Smart Lock Exterior Components",
            description: "Mount touch panel and biometric reader outside",
            details: [
              { title: "Exterior Panel Installation", description: "Slide exterior panel onto lock mechanism from outside door. Ensure panel sits flush with door face - no protruding edges. Tighten mounting bolts securely." },
              { title: "Biometric Sensor Setup", description: "Press biometric reader and calibrate with a test fingerprint. Register your fingerprint 2-3 times to establish multiple readings for reliable recognition." },
              { title: "Test Manual Lock Function", description: "Manually turn interior deadbolt lever - exterior biometric lock should turn in sync. If lag occurs, loosen slightly and retighten to avoid binding." },
            ]
          },
          {
            title: "Program Lock & Register Fingerprints",
            description: "Configure biometric access and remote control",
            details: [
              { title: "PIN Code Setup", description: "Set 4-8 digit master PIN code through biometric panel. This code unlocks door if fingerprints unavailable. Write down and secure in safe location." },
              { title: "Fingerprint Registration", description: "Register 3-5 fingerprints (yours, family members). Press each finger on sensor 3-4 times. Each fingerprint should unlock door within 1 second." },
              { title: "Backup Key Installation", description: "Install emergency backup key in lock housing (usually slot on exterior panel). This allows entry if batteries die - crucial for safety." },
              { title: "Hub Connection", description: "In smart home app, add smart door lock to hub. Scan QR code on lock or enter pairing code. Lock should appear in app within 2-3 minutes." },
            ]
          },
          {
            title: "Configure Lock Automations",
            description: "Set up automatic locking/unlocking schedules",
            details: [
              { title: "Auto-Lock Timer", description: "Configure lock to automatically engage 30 seconds after manual unlock. This prevents forgetting to lock door - default setting for security." },
              { title: "Scheduled Unlocking", description: "Set lock to unlock at 7 AM on weekdays (departure time). Lock unlocks for 5 seconds then re-locks. Test timing before relying on automation." },
              { title: "Guest Access Setup", description: "Create temporary PIN codes for guests. Set expiration date/time (e.g., valid for 48 hours). Guest code automatically disables after expiration." },
              { title: "Emergency Unlock", description: "Enable 'lost phone' emergency unlock: press biometric sensor 3 times within 10 seconds = emergency unlock. Useful if you lose phone while at door." },
            ]
          },
        ]
      },
      {
        title: "Phase 3: Air Quality Monitor Setup",
        description: "Install environmental sensor to track indoor air quality",
        timeEstimate: "20 minutes",
        substeps: [
          {
            title: "Unbox & Inspect Air Quality Monitor",
            description: "Prepare sensor for installation",
            details: [
              { title: "Component Check", description: "Monitor unit, power cable, calibration cartridge (one-time use), and wall mount bracket. Ensure calibration cartridge is sealed - do not remove yet." },
              { title: "Physical Inspection", description: "Check sensor ports for damage, dust, or debris. Use compressed air to gently clean sensor ports if dusty." },
              { title: "Calibration Required", description: "Before first use, monitor must calibrate against ambient air. Remove calibration cartridge (break seal) and insert into cartridge slot." },
            ]
          },
          {
            title: "Install Monitor in Optimal Location",
            description: "Position sensor for accurate air quality readings",
            details: [
              { title: "Location Selection", description: "Install in bedroom or living room - NOT kitchen (cooking fumes skew readings) or bathroom (moisture affects sensors). Choose central location in room." },
              { title: "Mounting Height", description: "Mount 3-4 feet from floor on wall shelf or stand. This is breathing zone height - captures air quality at face level when sitting/lying." },
              { title: "Distance from Air Sources", description: "Keep 3+ feet away from AC vents, fans, or windows. Direct airflow causes fluctuating readings. Also avoid direct sunlight on sensor." },
            ]
          },
          {
            title: "Power On & Calibration",
            description: "Activate sensor and perform initial calibration",
            details: [
              { title: "Power Connection", description: "Plug into power outlet. LED should illuminate and begin flashing. Calibration process takes 24-48 hours - do not move or unplug during this period." },
              { title: "Calibration Process", description: "During first 48 hours, monitor takes baseline readings of air quality. Keep room well-ventilated and ensure normal activity continues (do not seal room)." },
              { title: "Post-Calibration Check", description: "After 48 hours, readings should stabilize. CO2: 400-1000 ppm normal, VOCs: minimal levels. If readings unusually high, check for air quality problems (closed windows, smoking, etc)." },
            ]
          },
          {
            title: "Connect to Smart Hub",
            description: "Link air quality monitor to home automation system",
            details: [
              { title: "App Setup", description: "In smart home app, select 'Add Device' and choose 'Air Quality Monitor'. Scan QR code on back of monitor or enter device ID manually." },
              { title: "Room Assignment", description: "Assign monitor to room name (e.g., 'Master Bedroom', 'Living Room'). This allows tracking air quality by room in app." },
              { title: "Alert Configuration", description: "Set alert thresholds: poor air quality = CO2 above 1200 ppm. Configure app notification when threshold exceeded. Alert can trigger automatic fan or purifier turn-on." },
            ]
          },
          {
            title: "Automate Air Quality Response",
            description: "Create automations based on air quality measurements",
            details: [
              { title: "Air Purifier Trigger", description: "If available, connect air purifier to hub and automate: 'When CO2 exceeds 1000 ppm, turn on air purifier to medium speed for 30 minutes'." },
              { title: "Window Alert", description: "If air quality poor (high CO2/VOCs), send notification suggesting 'Open windows for 15 minutes to improve air quality'." },
              { title: "Sleep Mode", description: "Create automation that checks air quality at bedtime. If poor, alert you before sleep - improves sleep quality." },
            ]
          },
        ]
      },
      {
        title: "Phase 4: Smart Lighting Setup",
        description: "Install AI-enabled smart bulbs for automated lighting control",
        timeEstimate: "20 minutes",
        substeps: [
          {
            title: "Replace Traditional Bulbs with Smart Bulbs",
            description: "Install smart bulbs in desk lamp and room fixtures",
            details: [
              { title: "Turn Off Power", description: "At wall switch or circuit breaker, turn off power to light fixture. Wait 30 seconds to ensure capacitors fully discharge." },
              { title: "Remove Old Bulb", description: "Unscrew traditional bulb by rotating counter-clockwise (15-20 turns). Set aside for recycling." },
              { title: "Install Smart Bulb", description: "Screw in smart bulb by rotating clockwise until snug (do not over-tighten). Ensure bulb is fully seated - loose bulbs cause flickering." },
              { title: "Power Restoration", description: "Turn power back on at switch/breaker. Smart bulb should flicker briefly during initialization (normal behavior). Wait 30 seconds for bulb to stabilize." },
            ]
          },
          {
            title: "Connect Bulbs to Smart Hub",
            description: "Pair smart bulbs with home automation system",
            details: [
              { title: "App Discovery", description: "In smart home app, select 'Add Device' and choose 'Smart Bulb'. App will search for nearby unpaired bulbs (usually finds within 30 seconds)." },
              { title: "Bulb Pairing", description: "Select bulb from list and confirm pairing. Bulb will flash off/on 3 times confirming connection. Bulb should now appear in app." },
              { title: "Room Assignment", description: "Name each bulb (e.g., 'Desk Lamp', 'Bedroom Light', 'Ceiling Light'). Assign to correct room for organized control." },
            ]
          },
          {
            title: "Configure Lighting Scenes",
            description: "Create preset lighting configurations for different activities",
            details: [
              { title: "Work Scene", description: "Bright white light (5000K color temperature) at full brightness. Reduces eye strain during daytime work. Set 'Work' scene to activate with single tap." },
              { title: "Evening Scene", description: "Warm white light (3000K) at 70% brightness. Reduces blue light as evening approaches, supporting healthy sleep cycle." },
              { title: "Movie Scene", description: "Low ambient light (10% brightness, 2700K warm). Prevents screen glare and cinema-like experience. Bulbs automatically dim to this level." },
              { title: "Sleep Scene", description: "Very dim warm light (2700K, 1-5% brightness) or complete darkness. Gradual transition to 'off' over 10 minutes to aid sleep onset." },
            ]
          },
          {
            title: "Set Up Automated Schedules",
            description: "Configure lighting to change automatically based on time and activity",
            details: [
              { title: "Morning Activation", description: "Desk lamp auto-activates at 7 AM to 'Work' scene. Gradually increases brightness over 5 minutes to gently wake you. Disabled on weekends." },
              { title: "Evening Transition", description: "All lights automatically change to 'Evening' scene at 6 PM. Color temperature gradually warms as evening progresses (3000K to 2700K)." },
              { title: "Sleep Time", description: "All lights transition to 'Sleep' scene at 10:30 PM. Brightness gradually reduces to zero over 10 minutes, then lights turn off." },
              { title: "Away Mode", description: "When away from home (location-based), lights randomly activate/deactivate to simulate occupancy for security. Prevents burglars from targeting empty home." },
            ]
          },
        ]
      },
      {
        title: "Phase 5: Multi-Device Charging Station Setup",
        description: "Install unified charging hub and integrate with smart home",
        timeEstimate: "15 minutes",
        substeps: [
          {
            title: "Position Charging Station",
            description: "Install station at convenient location with optimal access",
            details: [
              { title: "Location Selection", description: "Place on desk, nightstand, or kitchen counter. Choose location with nearby power outlet (extend with surge protector if needed). Ensure accessible without knocking over." },
              { title: "Surface Stability", description: "Verify charging station sits flat and doesn't wobble. If on carpet, place under anti-slip mat to prevent shifting. Station should not move when plugging in cables." },
              { title: "Cable Organization", description: "Route charging cables behind station if possible. Use velcro cable ties to bundle multiple cables. This creates clean appearance and prevents tangling." },
            ]
          },
          {
            title: "Connect Charging Station to Power",
            description: "Establish safe power supply for multiple devices",
            details: [
              { title: "Surge Protector", description: "Connect charging station to surge protector, NOT directly to wall outlet. Surge protector prevents damage from power spikes that can destroy devices." },
              { title: "Power Draw Verification", description: "Check charging station specifications for power draw (usually 30-60W). Ensure surge protector has sufficient capacity (multiply by 1.5x minimum)." },
              { title: "Test Activation", description: "Turn on surge protector. All station LED indicators should illuminate. Try plugging in one device and verify charging current flows." },
            ]
          },
          {
            title: "Calibrate for Device Types",
            description: "Configure charging station for different device sizes and types",
            details: [
              { title: "Device Slot Assignment", description: "Charging stations have specialized slots: fast-charge USB-C, standard USB-A, wireless charging pad. Assign highest-draw devices to fast-charge slots." },
              { title: "Cable Configuration", description: "Adjust included cables for different device types: Lightning, USB-C, Micro-USB. Most stations include 3-4 cable types. Identify which device uses which cable." },
              { title: "Charging Speed Test", description: "Charge one device through each slot. Monitor charging current with phone app (usually 1-2.5A per slot). Slower charging indicates underpowered supply." },
            ]
          },
          {
            title: "Integration with Smart Home",
            description: "Connect charging station to home automation system",
            details: [
              { title: "Smart Outlet Connection", description: "If charging station has smart outlet feature, add to hub. Allows turning station on/off remotely and setting power-on/off schedules." },
              { title: "Power Schedule Setup", description: "Create automation: 'Turn off charging station at 11 PM, turn on at 7 AM'. This prevents 24/7 charging which reduces battery lifespan." },
              { title: "Charging Alerts", description: "If available, configure notifications when devices finish charging. Prevents over-charging and reminds you to unplug devices." },
              { title: "Energy Monitoring", description: "Track power consumption of charging station. Most stations draw 5-10W even with no devices plugged in. Schedule off-hours to reduce energy waste." },
            ]
          },
        ]
      },
    ],
    safetyWarnings: [
      "Smart door locks require fresh AA batteries - replace annually. Weak batteries reduce biometric reader response time to 3+ seconds",
      "Biometric sensors can malfunction if fingers are wet or dirty - clean hands before registration for accurate readings",
      "Air quality monitors contain sensitive sensors - do not expose to direct heat sources (radiators, heaters, sunlight). This causes false readings.",
      "Smart bulbs use radiofrequency (WiFi/Zigbee) - do not use near medical devices like pacemakers without consulting doctor",
      "Charging station can overheat if overloaded - do not exceed rated wattage capacity. Station may shut down automatically if overheated.",
      "Smart home hubs collect personal location and usage data - ensure WiFi has strong password and enable two-factor authentication",
      "Do not use smart door lock biometric if you have cuts, bruises, or swelling on fingerprints - lock may not recognize fingers",
      "Air quality monitors cannot measure radon gas (colorless, radioactive) - if concerned about radon, order separate radon test kit",
      "Smart bulbs contain electronic components - do not dispose in regular trash. Use e-waste recycling program.",
      "WiFi signal weakens with distance - if devices fail to connect after installation, move hub closer or add WiFi extender",
    ],
    aiDisclaimer: "⚠️ This guide was generated by AI. Always consult smart home security experts. Test all automations thoroughly before relying on them for security.",
    costEstimate: "$559.95",
  },
  {
    id: 4,
    title: "Professional Audio Recording Studio",
    category: "AUDIO",
    rating: 4.9,
    reviews: 2134,
    difficulty: "INTERMEDIATE",
    timeToComplete: "3-4 hours",
    overview: "Create professional-grade audio recording environment with studio-quality microphone, audio interface, and acoustic treatment. Perfect for podcasts, voiceovers, and music recording.",
    products: [
      { name: "Condenser Microphone Pro", id: 17, price: "$129.99" },
      { name: "Audio Interface USB Pro", id: 20, price: "$179.99" },
      { name: "XLR Cable Bundle Pro", id: 33, price: "$39.99" },
      { name: "Pop Filter Studio", id: 34, price: "$19.99" },
      { name: "Cable Management System", id: 35, price: "$24.99" },
    ],
    steps: [
      {
        title: "Phase 1: Microphone & Shock Mount Installation",
        description: "Install professional condenser microphone on isolation system",
        timeEstimate: "30 minutes",
        substeps: [
          {
            title: "Assemble Shock Mount",
            description: "Build microphone isolation system to eliminate vibration",
            details: [
              { title: "Shock Mount Assembly", description: "Attach elastic strings to microphone clip cradle. Usually 3-4 elastic bands hold microphone suspended. Ensure all bands are taut but not over-stressed (should stretch about 2 inches)." },
              { title: "Microphone Installation", description: "Place microphone into shock mount cradle. Microphone should sit centered with no touching sides of cradle - this prevents vibration transmission." },
              { title: "Stability Test", description: "Gently tap shock mount stand - microphone should isolate from vibration. If vibration transmits to mic, loosen elastic bands slightly." },
            ]
          },
          {
            title: "Mount Shock Mount on Boom Arm",
            description: "Install microphone assembly on adjustable stand",
            details: [
              { title: "Boom Arm Installation", description: "Attach shock mount to boom arm using provided mount adapter. Boom arm should have ball joint allowing 360-degree rotation and tilt." },
              { title: "Height Adjustment", description: "Adjust boom arm height so microphone is at mouth level when sitting in recording chair. Microphone should be 1-2 feet in front of face." },
              { title: "Balance Verification", description: "Boom arm should maintain position without drifting. If arm drops, tighten friction knob at ball joint. Over-tightening prevents smooth adjustment." },
            ]
          },
          {
            title: "Configure Microphone for Studio Use",
            description: "Prepare microphone for audio capture",
            details: [
              { title: "Pattern Selection", description: "Most studio mics have switchable polar patterns: omnidirectional (all directions), cardioid (front), supercardioid (front with more rejection). For studio recording, use cardioid (rejects background noise from sides)." },
              { title: "Presence Peak Adjustment", description: "Some mics have presence peak switch (usually 3-5 kHz range). Enable for vocals to add clarity/presence. Disable if recording sounds too harsh/bright." },
              { title: "Low-Cut Filter", description: "Enable if available to attenuate frequencies below 100Hz (reduces rumble, traffic noise, air conditioning hum). Usually labeled as '80Hz high-pass filter'." },
            ]
          },
          {
            title: "Position for Optimal Recording",
            description: "Place microphone at ideal distance and angle",
            details: [
              { title: "Mouth Distance", description: "Position microphone 6 inches from mouth. This distance provides presence and proximity effect (warm, intimate sound) while minimizing plosives." },
              { title: "Angle Adjustment", description: "Angle microphone 45 degrees slightly off-axis from mouth. This direction reduces harsh plosive sounds while maintaining full frequency response." },
              { title: "Mic Height", description: "Microphone diaphragm should be at same height as mouth. Looking straight ahead, you should see microphone mesh head-on (not looking up or down)." },
            ]
          },
        ]
      },
      {
        title: "Phase 2: Pop Filter Installation",
        description: "Install protective barrier to reduce plosive sounds",
        timeEstimate: "15 minutes",
        substeps: [
          {
            title: "Attach Pop Filter Mount",
            description: "Install pop filter support structure",
            details: [
              { title: "Gooseneck Attachment", description: "Most pop filters use flexible gooseneck that mounts to microphone stand. Insert gooseneck into provided clamp on stand. Gooseneck should bend easily but hold position." },
              { title: "Position Adjustment", description: "Bend gooseneck so pop filter sits 2 inches in front of microphone. Filter should not touch microphone diaphragm - any contact attenuates high frequencies." },
              { title: "Stability Check", description: "Gooseneck should not vibrate or oscillate. If it wobbles, tighten clamp or adjust angle to reduce leverage." },
            ]
          },
          {
            title: "Install Pop Filter Screen",
            description: "Mount protective acoustic mesh",
            details: [
              { title: "Mesh Insertion", description: "Slide foam or mesh filter into pop filter frame. Frame should hold filter snugly without crushing. Usually single or double-layer mesh (dual-layer blocks plosives more effectively)." },
              { title: "Orientation Check", description: "Mesh/foam should face toward mouth (plosive source). Back side should face microphone diaphragm." },
              { title: "Tightness Verification", description: "Filter should not rattle or shift in frame. Gently tug filter - should not slide in or out." },
            ]
          },
          {
            title: "Optimize Pop Filter Positioning",
            description: "Fine-tune filter distance for plosive reduction",
            details: [
              { title: "Plosive Test Recording", description: "Record yourself saying 'P' and 'B' sounds repeatedly. Listen for harsh 'pop' sounds indicating plosives." },
              { title: "Distance Adjustment", description: "If still hearing plosives, move filter closer to mouth (minimum 1 inch). If recording sounds muffled, move filter slightly away." },
              { title: "Height Matching", description: "Ensure pop filter is positioned so plosive burst travels through filter center, not around edges. Adjust mouth position or filter height as needed." },
            ]
          },
        ]
      },
      {
        title: "Phase 3: Audio Interface Connection & Configuration",
        description: "Install and configure external audio processor",
        timeEstimate: "45 minutes",
        substeps: [
          {
            title: "Connect Audio Interface to Computer",
            description: "Establish audio data connection",
            details: [
              { title: "USB Cable Selection", description: "Use USB 3.0 or Thunderbolt cable (if supported). USB 2.0 works but may cause latency issues with monitoring. Cable should be high-quality (twisted pair, proper shielding)." },
              { title: "Direct Connection", description: "Connect interface directly to computer USB port, NOT through hub. Direct connection ensures lowest latency (1-5ms vs 10-20ms through hub)." },
              { title: "Connection Verification", description: "Computer should recognize interface within 10 seconds. Windows/Mac will auto-detect and install generic drivers initially." },
            ]
          },
          {
            title: "Connect Microphone via XLR Cable",
            description: "Establish professional audio signal path",
            details: [
              { title: "Cable Selection", description: "Use quality balanced XLR cable (twisted pair inside shielding). Cable length should be 6-15 feet - shorter cables reduce noise pickup." },
              { title: "Connection Method", description: "Connect microphone XLR output to audio interface XLR input labeled 'Mic In' or 'Input 1'. XLR connectors should click firmly into place - loose connections cause crackling or no audio." },
              { title: "Polarity Check", description: "If recording sounds thin or weak, check XLR cable polarity. Some cables have reversed wiring - try opposite end of XLR connector if available." },
            ]
          },
          {
            title: "Install Driver Software",
            description: "Install manufacturer drivers for optimal performance",
            details: [
              { title: "Driver Download", description: "Visit manufacturer website and download latest drivers for your audio interface model and operating system. Always use latest version - drivers continually improve." },
              { title: "Installation Process", description: "Run driver installer and follow prompts. Usually requires 2-3 minutes. Some interfaces require restart after installation." },
              { title: "Verification", description: "After installation, open audio settings. Audio interface should appear as default input/output device. System sound output should play through interface speakers." },
            ]
          },
          {
            title: "Calibrate Input Levels",
            description: "Set proper microphone input level to prevent distortion",
            details: [
              { title: "Gain Structure", description: "Gain knob on interface should be set so speaking at normal volume reaches -6dB on input meter. This leaves 6dB headroom to prevent clipping/distortion." },
              { title: "Peak Monitoring", description: "Speak and sing at normal and loud volumes. Input meter should peak at -6dB (not go above -3dB, not below -12dB). Adjust gain accordingly." },
              { title: "Noise Floor Check", description: "Record 10 seconds of silence in recording room. Playback and verify you barely hear room noise. If loud hum present, identify source (check grounding)." },
            ]
          },
        ]
      },
      {
        title: "Phase 4: Cable Management & Acoustic Treatment",
        description: "Organize cables and install sound treatment for professional recordings",
        timeEstimate: "1 hour",
        substeps: [
          {
            title: "Organize Audio Cables",
            description: "Implement professional cable management system",
            details: [
              { title: "Cable Routing", description: "Route XLR and USB cables along desk edges or through cable trays (not across floor - trip hazard). Keep audio cables away from AC power cables (reduces EMI/hum)." },
              { title: "Cable Protection", description: "Use cable ties every 12 inches to bundle cables. Loose cables pick up electromagnetic noise. Ensure no sharp bends (minimum 3-inch bend radius prevents internal wire damage)." },
              { title: "Labeling System", description: "Label each cable at both ends (e.g., 'Mic to Interface', 'Interface to Computer'). Makes troubleshooting much faster." },
              { title: "Spare Cable Routing", description: "Coil spare cables loosely on desk shelf. Tight coils create inductance causing hum in audio recordings." },
            ]
          },
          {
            title: "Install Bass Traps",
            description: "Add acoustic treatment to absorb low frequencies",
            details: [
              { title: "Placement Strategy", description: "Place bass traps in room corners (where bass energy accumulates). Typically one trap per corner (4 corners = 4 traps). Bass traps should be 1-2 feet tall minimum." },
              { title: "Mount Method", description: "Use adhesive strips or mounting brackets to secure traps to walls. Ensure traps cannot fall or shift. Alternatively, place on floor against walls." },
              { title: "Coverage Test", description: "Record bass notes and listen. Bass should sound controlled (not boomy or exaggerated). If still boomy after 1 trap per corner, add second trap per corner." },
            ]
          },
          {
            title: "Install Sound Diffusers",
            description: "Add acoustic treatment to scatter mid-high frequencies",
            details: [
              { title: "Placement Location", description: "Mount on walls opposite microphone (behind you while recording). Diffusers scatter sound waves to reduce reflections. Typically 2-3 diffusers sufficient for small room." },
              { title: "Height Position", description: "Install diffusers at ear height and above (not floor level). This matches sound path from mouth to wall and back." },
              { title: "Distance from Wall", description: "Mount diffusers 2-3 inches away from wall (air gap improves effectiveness). Mounting directly on wall reduces performance." },
            ]
          },
          {
            title: "Add Absorption Panels",
            description: "Install sound-absorbing material to reduce reflections",
            details: [
              { title: "Strategic Placement", description: "Install absorption panels on sides of recording area (30-40% of wall space). Too much absorption (>50%) makes room sound dead/unnatural." },
              { title: "Panel Spacing", description: "Space panels 2-3 feet apart on walls. Even coverage reduces flutter echo and reflections." },
              { title: "Recording Quality Check", description: "Record test vocals with acoustic treatment installed. Room reflections should be minimal (sound should be clear without echo). Space should sound lively, not dead." },
            ]
          },
        ]
      },
      {
        title: "Phase 5: Software Configuration & Final Testing",
        description: "Configure recording software and perform quality tests",
        timeEstimate: "45 minutes",
        substeps: [
          {
            title: "Configure Digital Audio Workstation (DAW)",
            description: "Set up recording software for professional results",
            details: [
              { title: "Audio Device Selection", description: "In DAW settings, select audio interface as input/output device. Audio should route through interface preamp (not computer's built-in audio)." },
              { title: "Sample Rate Setting", description: "Set sample rate to 44.1kHz (CD quality) or 48kHz (video/professional standard). Do NOT use 96kHz+ for podcasts (unneeded, larger files)." },
              { title: "Bit Depth Configuration", description: "Set to 24-bit (professional standard). 16-bit is acceptable but 24-bit provides more headroom and flexibility for editing." },
              { title: "Buffer Size", description: "Set buffer to 256-512 samples for lowest latency. Lower buffer = less delay hearing yourself in headphones. Balance with computer CPU capability." },
            ]
          },
          {
            title: "Enable Monitoring & Headphone Mix",
            description: "Set up real-time audio monitoring",
            details: [
              { title: "Direct Monitoring", description: "Enable 'direct monitoring' or 'low-latency monitoring' in interface settings. This allows hearing yourself without software delay (crucial for real-time feedback)." },
              { title: "Headphone Level", description: "Set headphone output to safe listening level (-20dB is good starting point). Listen to microphone while speaking - you should hear yourself clearly without delay." },
              { title: "Headphone Mix Balance", description: "If available, balance microphone input vs playback audio in headphone mix. For recording, you want to hear mainly your own voice with playback track faintly." },
            ]
          },
          {
            title: "Perform Quality Recordings",
            description: "Record test samples and evaluate audio quality",
            details: [
              { title: "Spoken Word Test", description: "Record 2-3 minutes of yourself reading text at natural speaking volume and pace. Listen back - audio should be clear with no distortion, background noise minimal." },
              { title: "Dynamic Range Test", description: "Record spoken passage varying from quiet to loud volumes. Quiet words should be audible, loud words should not distort. Entire recording should maintain consistent presence." },
              { title: "Background Noise Analysis", description: "Record 30 seconds of silence (no speaking). Listen carefully for hum (AC power - 50/60Hz), hiss (preamp noise), or rumble (HVAC). If issues present, troubleshoot." },
              { title: "Problem-Solve", description: "If recording has issues: hum = check grounding, hiss = reduce gain/check cables, rumble = install bass traps, distortion = reduce input gain." },
            ]
          },
          {
            title: "Extended Session Test",
            description: "Run full recording session to verify reliability",
            details: [
              { title: "30-Minute Recording", description: "Record 30 minutes continuously (simulates podcast episode or interview). Monitor audio levels throughout. Should remain consistent with no dropouts or glitches." },
              { title: "Equipment Performance", description: "Check CPU usage (should stay under 30%), audio interface indicators (no clipping lights), and headphone audio (no crackling/distortion)." },
              { title: "Post-Session Analysis", description: "Listen to entire recording at normal playback level. Identify any issues (clicks, pops, background noise) and troubleshoot before live recordings." },
            ]
          },
        ]
      },
    ],
    safetyWarnings: [
      "Condenser microphones are sensitive to moisture and require protective storage - use microphone case or protective bag when not in use",
      "Do not unplug/replug XLR cables while audio is playing or recording - can cause loud pops/clicks that damage speakers or ears",
      "Ensure audio interface power supply is properly grounded - use 3-prong outlets and surge protectors to prevent hum/ground loops",
      "Keep all drinks and beverages away from microphone and audio interface - spills cause permanent electrical damage",
      "Use shock mount properly - do not touch microphone or stand while recording (vibration transmission creates unwanted noise in recordings)",
      "Acoustic treatment materials can be fire hazards - ensure materials are fire-rated if installing in commercial/public spaces",
      "Extended headphone use at high volumes can cause hearing damage - limit sessions to 2 hours, take 15-minute breaks between sessions",
      "Bass traps can become heavy and unstable if not properly secured - ensure mounting hardware can support weight (typically 5-15 lbs per trap)",
      "Condenser microphones require phantom power (usually provided by audio interface) - enable phantom power only if microphone is connected (can damage equipment)",
      "Store audio cables in cool, dry place - extreme heat/cold or moisture causes connector corrosion and intermittent connection problems",
    ],
    aiDisclaimer: "⚠️ This guide was generated by AI. Consult professional audio engineers for studio design. Acoustic treatment is highly dependent on room characteristics - invest in room analysis for best results.",
    costEstimate: "$394.95",
  },
  {
    id: 5,
    title: "4K Video Production & Cinematic Setup",
    category: "VIDEO",
    rating: 4.8,
    reviews: 1765,
    difficulty: "ADVANCED",
    timeToComplete: "5-6 hours",
    overview: "Create cinema-quality video production workflow with drone footage, professional lighting, high-capacity storage, and color grading setup. For filmmakers and video professionals.",
    products: [
      { name: "8K Webcam Ultra", id: 16, price: "$199.99" },
      { name: "Mini 4K Drone Pro", id: 26, price: "$299.00" },
      { name: "Professional Ring Light 4K", id: 14, price: "$99.99" },
      { name: "Monitor Light Bar AI", id: 18, price: "$89.99" },
      { name: "Portable SSD 2TB", id: 15, price: "$149.99" },
      { name: "Portable 4K Projector", id: 40, price: "$499.99" },
    ],
    steps: [
      {
        title: "Phase 1: Drone Setup & Flight Authorization",
        description: "Prepare drone for aerial cinematography",
        timeEstimate: "1 hour",
        substeps: [
          {
            title: "Unbox & Assemble Drone",
            description: "Prepare drone for operation",
            details: [
              { title: "Component Inspection", description: "Verify drone body, 4 propellers, remote controller, batteries, charging cable, and calibration card all present. Inspect for damage - cracks indicate potential flight instability." },
              { title: "Propeller Installation", description: "Attach 4 propellers to drone motors. Each propeller usually labeled (A/B) - ensure correct propeller on correct motor (wrong propellers cause unstable flight). Click until secured." },
              { title: "Battery Installation", description: "Install battery into drone body (usually slides into slot). Battery should lock firmly with click. Check battery voltage - should read 3.7-4.2V per cell (6S battery = 7.4-16.8V)." },
              { title: "Remote Controller Setup", description: "Install 8 AA batteries into remote controller (usually 2 sets of 4 in each grip). Controller should power on and display signal strength icon." },
            ]
          },
          {
            title: "Calibrate & Configure Drone",
            description: "Prepare drone for accurate flight",
            details: [
              { title: "Download Mobile App", description: "Install drone manufacturer app (DJI Go, Auterion, etc.) on smartphone. Create account and register drone using serial number and QR code." },
              { title: "Compass Calibration", description: "Run compass calibration in app: rotate drone 360 degrees in 2 horizontal directions, then vertical. Takes 2-3 minutes. Calibration essential for accurate GPS positioning." },
              { title: "IMU Calibration", description: "Level drone on flat surface and run IMU (gyroscope/accelerometer) calibration. Drone should sit level during entire calibration process." },
              { title: "Camera Test", description: "Verify camera auto-focuses correctly, gimbal responds to app commands, and image preview displays properly on app." },
            ]
          },
          {
            title: "Check Airspace & Obtain Authorization",
            description: "Ensure legal flight permissions",
            details: [
              { title: "Airspace Check", description: "Use FAA B4UFLY app or local aviation authority website to check airspace. Green zones = OK to fly, yellow zones = caution areas, red zones = flight prohibited." },
              { title: "Registration", description: "Register drone with aviation authority (FAA in US, different agencies in other countries). Most agencies require online registration ($5-15) and 2-3 day processing." },
              { title: "Insurance Verification", description: "Verify commercial drone insurance coverage if flying for business. Most standard homeowner insurance does NOT cover drone flights." },
              { title: "Location Scouting", description: "Visit filming location beforehand. Identify visual landmarks, note magnetic interference sources (power lines, metal structures), and verify GPS signal reception." },
            ]
          },
          {
            title: "Pre-Flight Checklist",
            description: "Verify all systems operational before takeoff",
            details: [
              { title: "Weather Check", description: "Wind speed <15 mph (25 kph) for safe flight. Rain/snow not permitted. Temperature 5-40°C (14-104°F) safe operating range. Check 2 hours before flight." },
              { title: "Battery Status", description: "Check both drone and controller battery charge. Drone battery should read 100% (full charge required). Controller battery should show all 4 segments." },
              { title: "GPS Lock", description: "Wait for app to display 'GPS Lock Acquired' (usually 20-60 seconds). Weak GPS signal causes unstable flight. If no lock after 2 minutes, change location (away from buildings)." },
              { title: "Motor Test", description: "In app, run motor test: throttle up slowly, verify all 4 motors spin smoothly with increasing speed. No stuttering or unequal speeds indicates motor problem." },
            ]
          },
        ]
      },
      {
        title: "Phase 2: Camera & Gimbal Configuration",
        description: "Set up drone camera for 4K cinematic recording",
        timeEstimate: "45 minutes",
        substeps: [
          {
            title: "Configure Camera Settings",
            description: "Optimize camera for cinematic footage",
            details: [
              { title: "Resolution & Frame Rate", description: "Set to 4K DCI (4096x2160) at 60fps for smooth footage with maximum resolution. Lower to 1080p at 60fps if storage limited. Avoid higher frame rates (120fps) unless doing slow-motion." },
              { title: "Shutter Speed", description: "Set to 1/100s (180° shutter rule: shutter = 2x frame rate). 1/100s for 60fps footage. This creates cinematic motion blur. Avoid shutter faster than 1/200s (looks jittery)." },
              { title: "ISO Setting", description: "For outdoor daytime shooting, set ISO to 100-400. Increase to 800-1600 in low light. Higher ISO = more noise. Maintain shutter speed = ISO more important." },
              { title: "White Balance", description: "Set to 5600K (daylight) for outdoor shoots. Avoid auto white balance - it constantly adjusts causing color flickering in final footage." },
            ]
          },
          {
            title: "Gimbal Calibration & Balancing",
            description: "Ensure smooth, stable video capture",
            details: [
              { title: "Gimbal Startup", description: "Power drone and wait 30 seconds for gimbal to initialize. Gimbal should self-level horizontally and seek neutral position. Listen for smooth motor operation (no grinding)." },
              { title: "Balance Check", description: "Visually inspect gimbal balance: camera should sit level without tilting. If tilted, adjust gimbal balance weights (small adjustment screws on gimbal arms)." },
              { title: "Responsiveness Test", description: "In app, tilt camera using virtual gimbal controls. Camera should respond instantly (no lag). Frame should remain level while tilting - tests gimbal stabilization." },
              { title: "Field of View Selection", description: "Set gimbal to desired focal length: 24mm (wide - environmental context), 35mm (normal - landscape), 50mm (narrow - detail). Wider FOV = more immersive, narrower = more cinematic." },
            ]
          },
          {
            title: "Establish 3-Axis Gimbal Lock",
            description: "Enable stabilization for smooth footage",
            details: [
              { title: "Roll Stabilization", description: "Enable roll axis lock: drone pitch/yaw movement should NOT rotate camera horizontally. Camera roll should remain level even if drone tilts 30 degrees." },
              { title: "Pitch Stabilization", description: "Enable pitch axis lock: drone forward/backward movement should NOT tilt camera vertically. Footage remains framed regardless of drone movement." },
              { title: "Yaw Stabilization", description: "Enable yaw axis lock: drone rotation should NOT spin camera. Enabling allows smooth panning without drone body rotating." },
            ]
          },
        ]
      },
      {
        title: "Phase 3: Aerial Cinematography Flight",
        description: "Capture smooth 4K aerial footage with drone",
        timeEstimate: "1.5 hours",
        substeps: [
          {
            title: "Execute Takeoff & Climb",
            description: "Safely launch drone into air",
            details: [
              { title: "Launch Position", description: "Place drone on flat, open ground at least 15 feet away from obstacles (trees, buildings, people). Clear 100-foot radius airspace." },
              { title: "Throttle Increase", description: "Slowly increase throttle until drone hovers (usually 40-50% throttle). Hover at 1-2 feet altitude for 5 seconds - verify stable flight." },
              { title: "Ascend Gradually", description: "Increase altitude 100 feet per 10 seconds. Climb to desired altitude (usually 50-200 feet for establishing shots, up to 400 feet max for legal compliance)." },
              { title: "Stabilization Check", description: "At target altitude, release throttle stick (drone should hover automatically). Verify no drift or oscillation. If unstable, land and recalibrate." },
            ]
          },
          {
            title: "Film Establishing Shots",
            description: "Capture wide environmental footage",
            details: [
              { title: "Orbit Movement", description: "Move drone sideways while rotating camera to follow subject. Creates cinematic 'orbit' effect. Maintain constant radius from subject (100-200 feet). Move smoothly at 20-30% throttle." },
              { title: "Crane Movement", description: "Move drone straight up or down while slowly pushing forward. Creates illusion of rising/descending while pulling back - very cinematic. Take 30-45 seconds per movement." },
              { title: "Parallax Movement", description: "Move drone sideways to create depth effect where foreground and background move at different speeds. Enhances 3D feeling of footage." },
            ]
          },
          {
            title: "Capture Detail & Close-up Shots",
            description: "Film specific subjects with precision",
            details: [
              { title: "Subject Tracking", description: "Use app's tracking feature to lock on subject. Drone automatically follows subject maintaining distance/angle. Test tracking with person walking or vehicle moving." },
              { title: "Close-up Approach", description: "Approach subject slowly (1-2 feet per second) while zooming in. Final shot should frame subject filling 70% of frame. Take 20-30 seconds per approach." },
              { title: "Gimbal Panning", description: "While drone hovers, use gimbal controls to pan across scene. Smooth pans at 10-15° per second look most cinematic. Avoid rapid pans (>30° per second)." },
            ]
          },
          {
            title: "Land Drone Safely",
            description: "Return drone to ground with precision",
            details: [
              { title: "Descent Approach", description: "Descend slowly: reduce altitude 50 feet per 10 seconds. Avoid rapid descent (can crash if propellers encounter objects). Monitor altitude display constantly." },
              { title: "Ground Awareness", description: "As approaching ground, scan area for obstacles, people, or animals. If landing zone unsafe, apply throttle to hover and reposition." },
              { title: "Touchdown", description: "Continue descent until drone gently touches ground. Release throttle and let drone settle. IMMEDIATELY disarm motors (turn off). Never leave powered drone on ground unattended." },
            ]
          },
        ]
      },
      {
        title: "Phase 4: 4K Webcam & Lighting Setup for Interview Footage",
        description: "Configure stationary camera and professional lighting for interviews",
        timeEstimate: "1 hour",
        substeps: [
          {
            title: "Mount Webcam at Interview Height",
            description: "Position camera at subject eye level",
            details: [
              { title: "Camera Height", description: "Mount camera on tripod at eye level of seated subject (usually 4-5 feet high). Avoid pointing down (unflattering, shows up nose) or up (shows forehead, creates shadows)." },
              { title: "Distance from Subject", description: "Position camera 6-8 feet away for medium shot frame. At this distance, subject should fill 50-60% of frame leaving space around shoulders." },
              { title: "Focus Testing", description: "Set camera to auto-focus and verify sharp focus on subject's eyes. Manual focus adjustment may be necessary if background similar brightness as subject." },
            ]
          },
          {
            title: "Install Professional Lighting",
            description: "Set up 3-point lighting for interview",
            details: [
              { title: "Key Light Installation", description: "Position ring light 6-8 feet from subject, 45° angle, slightly above eye level. Ring light should be brightest light, illuminating subject's face with flattering angles." },
              { title: "Fill Light Setup", description: "Position monitor light bar opposite key light (other side of camera). Fill light should be 50% intensity of key light, filling shadows on subject's opposite side." },
              { title: "Back Light Optional", description: "For higher production value, position third light behind subject pointing slightly upward. Separates subject from background, adds depth. Can be optional for simple interviews." },
              { title: "Color Temperature", description: "All lights should be same color temperature (5500K daylight or 3200K tungsten). Mixing temperatures creates color cast in footage." },
            ]
          },
          {
            title: "Test Lighting & Camera Feed",
            description: "Verify professional appearance",
            details: [
              { title: "Camera Preview", description: "Monitor camera feed on computer. Subject should appear well-lit with even lighting across face. Shadows should be soft, not harsh. Adjust light distances if too contrasty." },
              { title: "Skin Tone Check", description: "Subject should appear natural skin tone without orange, yellow, or blue casts. Adjust color temperature or move lights if color incorrect." },
              { title: "Shadow Quality", description: "Shadows on far side of face should be 2-3 stops darker than lit side (professional ratio). Not completely black but noticeable." },
            ]
          },
        ]
      },
      {
        title: "Phase 5: File Management, Color Grading & Export",
        description: "Import, organize, edit, and export professional 4K video",
        timeEstimate: "1.5 hours",
        substeps: [
          {
            title: "Transfer Footage to Storage",
            description: "Copy all video files to edit storage system",
            details: [
              { title: "SSD Connection", description: "Connect portable SSD via Thunderbolt cable directly to computer. Thunderbolt provides 40Gbps bandwidth - essential for 4K video transfer speeds." },
              { title: "Folder Organization", description: "Create folder structure: Project > Drone Footage > Raw, Project > Interview Footage > Raw, Project > B-Roll. Organized folders prevent lost footage." },
              { title: "File Transfer", description: "Copy all footage from drone memory cards and camera to SSD. Verify copy completed (file count matches source). NEVER format cards until verifying backup successful." },
              { title: "Backup Verification", description: "Copy SSD contents to external hard drive. Maintain two copies of all footage - one for editing, one backup. Prevents catastrophic data loss." },
            ]
          },
          {
            title: "Import & Organize in Editing Software",
            description: "Prepare footage for editing in video editor",
            details: [
              { title: "Project Setup", description: "Create new project in editing software (Adobe Premiere, DaVinci Resolve, etc). Set project resolution to 4K UHD (3840x2160) or 4K DCI (4096x2160)." },
              { title: "Import Settings", description: "Configure import settings: sequence resolution = 4K, frame rate = 60fps (match drone footage), color space = Rec.709." },
              { title: "File Organization", description: "Import footage into categorized bins: Drone A-roll, Interview B-roll, B-roll, Music/Sound. This makes finding clips fast during editing." },
              { title: "Proxy Files", description: "If computer cannot handle 4K smoothly, create proxy files at 1080p. Edit using proxies (fast), then auto-relink to 4K originals for final export." },
            ]
          },
          {
            title: "Color Grade Footage",
            description: "Adjust colors for cinematic look",
            details: [
              { title: "Set Monitoring Standard", description: "Calibrate monitor to Rec.709 color standard for accurate color reference. Uncalibrated monitors mislead color corrections - footage appears wrong on other screens." },
              { title: "Primary Color Correction", description: "Adjust exposure, saturation, and color balance for all footage. Ensure consistent colors across all clips (interviews, drone footage, B-roll)." },
              { title: "Secondary Color Correction", description: "Use curves and color wheels to fine-tune specific color ranges. Example: warm shadows, cool highlights (classic cinematic look)." },
              { title: "LUT Application", description: "Apply color LUT (Look-Up Table) to unify color across clips. Many free cinematic LUTs available (search 'free Premiere LUT'). LUT enhances mood/atmosphere." },
            ]
          },
          {
            title: "Export Final Video",
            description: "Render final 4K video files",
            details: [
              { title: "Export Settings", description: "Export settings: 4K UHD resolution, H.265 codec (better quality than H.264), 60fps frame rate, quality = 20-25 Mbps bitrate." },
              { title: "Multiple Formats", description: "Export 3 versions: 4K MP4 (YouTube upload, high quality), 1080p MP4 (social media, smaller file), 720p MP4 (mobile). Different platforms have different requirements." },
              { title: "Rendering Time", description: "4K export takes 2-5 hours depending on computer. Use multi-threaded export (utilize all CPU cores) for faster processing." },
              { title: "File Verification", description: "After export, verify video plays correctly in media player, plays smoothly (no stuttering), and file size reasonable (3-5GB for 4K, 15 minutes of footage)." },
            ]
          },
        ]
      },
    ],
    safetyWarnings: [
      "Drones have FAA regulations - flying over people, flying higher than 400 feet above ground, or flying near airports is ILLEGAL without authorization. Fines up to $27,500.",
      "Drone propellers rotate at 8000+ RPM and can cut skin - ensure 50+ foot radius clearance from people. Never operate indoors (propeller guard required).",
      "Drone batteries can catch fire if damaged - never pierce, drop heavily, or expose to extreme heat. Store in cool place away from flammable materials.",
      "Ensure visual line of sight with drone at all times - don't fly behind buildings or trees. Loss of signal causes drone to auto-return (which may crash into obstacles).",
      "Ring lights and projectors generate extreme heat (120-150°F) - do not touch during operation. Allow 15-30 minutes cooling time before handling. Never aim at skin.",
      "4K video files are MASSIVE (30-50GB per hour of footage) - maintain multiple backups. Single backup loss means losing entire production.",
      "Portable projectors have hot exhaust vents - ensure 12 inches clearance and good ventilation. Never block exhaust vents during operation.",
      "Editing 4K video requires powerful computer (16GB+ RAM, SSD required) - attempting on underpowered system causes crashes and data loss. Ensure sufficient storage.",
      "Thunderbolt cables are high voltage - do not use damaged cables (can damage equipment or cause injury). Use manufacturer-approved cables only.",
      "When working outdoors with drones and lighting, be aware of weather changes. Wind gusts >15 mph disrupt drone flight. Thunderstorms = IMMEDIATE SHUTDOWN and evacuation.",
    ],
    aiDisclaimer: "⚠️ This guide was generated by AI. Consult professional videographers for cinematic workflow. Adhere to ALL local drone regulations - penalties for violations are severe. Professional color grading highly recommended for best results.",
    costEstimate: "$1,339.95",
  },
];

export default function HowToGuides() {
  const [, setLocation] = useLocation();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [expandedStepId, setExpandedStepId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={howToBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" />
      </div>

      {/* Header */}
      <div className="border-b border-purple-900/50 sticky top-0 z-40 bg-gradient-to-br from-purple-950 via-black to-black backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="text-zinc-400 hover:text-white"
            data-testid="button-back-home"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-16">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <Badge className="mb-4 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 px-4 py-2 border border-purple-600/50 rounded-full text-sm uppercase tracking-widest font-bold">
              🛠️ Haynes Manual-Style Guides
            </Badge>
            <h1 className="text-6xl md:text-7xl font-bold font-[family-name:--font-display] mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              HOW TO BUILD
            </h1>
            <p className="text-2xl text-zinc-300 mb-4">
              Professional setups using the illest products on Amazon
            </p>
            <div className="bg-amber-900/20 border border-amber-600/50 rounded-lg p-4 mb-6 max-w-2xl mx-auto">
              <div className="flex gap-3 items-start">
                <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-amber-100 text-sm">
                  ⚠️ <strong>AI-Generated Content:</strong> These guides were created by AI with detailed step-by-step instructions, sub-steps, and safety information. Always consult professional resources, follow manufacturer instructions, and prioritize safety. Test equipment before use.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="relative py-16">
        <div className="container mx-auto px-4 relative z-10">
          <div className="space-y-6">
            {HOW_TO_GUIDES.map((guide, index) => (
              <motion.div
                key={guide.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-30 group-hover:opacity-60 blur transition duration-300" />
                <div className="relative bg-black/60 border border-white/10 rounded-lg overflow-hidden hover:border-purple-600/50 transition">
                  {/* Guide Header */}
                  <button
                    onClick={() => setExpandedId(expandedId === guide.id ? null : guide.id)}
                    className="w-full p-6 text-left hover:bg-white/5 transition"
                    data-testid={`button-expand-guide-${guide.id}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3 flex-wrap">
                          <h3 className="text-2xl font-bold text-white">{guide.title}</h3>
                          <Badge className="bg-purple-600/20 text-purple-300 px-3 py-1 text-xs">
                            {guide.difficulty}
                          </Badge>
                          <Badge className="bg-pink-600/20 text-pink-300 px-3 py-1 text-xs">
                            {guide.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 flex-wrap text-sm text-zinc-400">
                          <span>⭐ {guide.rating} ({guide.reviews} reviews)</span>
                          <span>⏱️ {guide.timeToComplete}</span>
                          <span className="font-bold text-green-400">Total: {guide.costEstimate}</span>
                        </div>
                      </div>
                      <ChevronDown className={`w-6 h-6 transition-transform ${expandedId === guide.id ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {/* Expanded Content */}
                  {expandedId === guide.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-white/10 p-6 space-y-8"
                    >
                      {/* Overview */}
                      <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-600/30 rounded-lg p-4">
                        <p className="text-zinc-300 text-sm leading-relaxed">{guide.overview}</p>
                      </div>

                      {/* Products List */}
                      <div>
                        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <Zap className="w-5 h-5 text-yellow-400" />
                          Required Products ({guide.products.length})
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {guide.products.map((product) => (
                            <div
                              key={product.id}
                              className="bg-black/50 border border-white/5 rounded p-3 hover:border-purple-500/50 transition"
                              data-testid={`product-item-${product.id}`}
                            >
                              <div className="flex justify-between items-start gap-2">
                                <div>
                                  <p className="text-white font-semibold text-sm">{product.name}</p>
                                  <a
                                    href={`/product/${product.id}`}
                                    className="text-purple-400 hover:text-purple-300 text-xs"
                                    data-testid={`link-product-${product.id}`}
                                  >
                                    View product →
                                  </a>
                                </div>
                                <p className="text-green-400 font-bold text-sm whitespace-nowrap">{product.price}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Detailed Steps */}
                      <div>
                        <h4 className="text-lg font-bold text-white mb-6">Detailed Instructions</h4>
                        <div className="space-y-4">
                          {guide.steps.map((step, stepIdx) => (
                            <div key={stepIdx} className="border border-white/10 rounded-lg overflow-hidden">
                              <button
                                onClick={() => {
                                  const stepId = `${guide.id}-${stepIdx}`;
                                  setExpandedStepId(expandedStepId === stepId ? null : stepId);
                                }}
                                className="w-full p-4 bg-gradient-to-r from-purple-900/30 to-pink-900/30 hover:from-purple-900/50 hover:to-pink-900/50 transition text-left flex items-center justify-between gap-3"
                                data-testid={`button-expand-step-${stepIdx}`}
                              >
                                <div>
                                  <p className="font-bold text-white text-sm">{step.title}</p>
                                  <p className="text-xs text-zinc-400 mt-1">{step.description}</p>
                                  {step.timeEstimate && <p className="text-xs text-primary mt-1">⏱️ {step.timeEstimate}</p>}
                                </div>
                                <ChevronDown className={`w-5 h-5 transition-transform flex-shrink-0 ${expandedStepId === `${guide.id}-${stepIdx}` ? 'rotate-180' : ''}`} />
                              </button>

                              {expandedStepId === `${guide.id}-${stepIdx}` && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  className="bg-black/40 border-t border-white/5 p-4 space-y-4"
                                >
                                  {step.substeps.map((substep, substepIdx) => (
                                    <div key={substepIdx} className="space-y-2">
                                      <div className="flex gap-3">
                                        <span className="font-bold text-purple-400 flex-shrink-0 text-sm">▸</span>
                                        <div className="flex-1">
                                          <p className="font-semibold text-white text-sm">{substep.title}</p>
                                          <p className="text-xs text-zinc-400 mt-1">{substep.description}</p>
                                          
                                          {substep.details && (
                                            <ul className="mt-3 space-y-2 ml-4">
                                              {substep.details.map((detail, detailIdx) => (
                                                <li key={detailIdx} className="border-l-2 border-purple-600/50 pl-3">
                                                  <p className="text-xs font-semibold text-purple-300">{detail.title}</p>
                                                  <p className="text-xs text-zinc-400 mt-0.5">{detail.description}</p>
                                                </li>
                                              ))}
                                            </ul>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </motion.div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Safety Warnings */}
                      <div className="bg-red-950/30 border border-red-900/50 rounded p-4">
                        <h4 className="text-lg font-bold text-red-300 mb-4 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" />
                          Safety Warnings & Important Notes ({guide.safetyWarnings.length})
                        </h4>
                        <ul className="space-y-3">
                          {guide.safetyWarnings.map((warning, idx) => (
                            <li key={idx} className="flex gap-3 text-sm">
                              <span className="text-red-400 font-bold flex-shrink-0 mt-0.5">•</span>
                              <span className="text-red-200">{warning}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* AI Disclaimer */}
                      <div className="bg-amber-950/30 border border-amber-900/50 rounded p-4">
                        <p className="text-amber-200 text-sm flex items-start gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                          <span>{guide.aiDisclaimer}</span>
                        </p>
                      </div>

                      {/* CTA Button */}
                      <Button 
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3"
                        data-testid={`button-view-products-${guide.id}`}
                      >
                        View All Products for This Build
                      </Button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="relative py-16">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Build?</h2>
            <p className="text-xl text-zinc-300 mb-8">Shop all the products you need on Amazon</p>
            <Button 
              onClick={() => setLocation("/")}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-8 py-4"
              data-testid="button-shop-all"
            >
              Shop All Products
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
