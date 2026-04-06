import * as THREE from 'three';

// Game Constants
const QUARTER_MILE_FEET = 1320;
const FEET_TO_METERS = 0.3048;
const RACE_DISTANCE = QUARTER_MILE_FEET * FEET_TO_METERS;

// Car Physics Configuration
const CAR_CONFIG = {
    mass: 1500, // kg
    enginePower: 450000, // Watts (about 600 HP)
    maxRPM: 7500,
    idleRPM: 1000,
    gearRatios: [3.5, 2.5, 1.8, 1.3, 1.0, 0.8], // 6-speed transmission
    finalDrive: 3.73,
    tireRadius: 0.35, // meters
    dragCoefficient: 0.35,
    frontalArea: 2.2, // m²
    rollingResistance: 0.015,
    brakeForce: 15000, // N
    clutchEngageTime: 0.3, // seconds
};

// Game States
const GameState = {
    IDLE: 'idle',
    PRESTAGE: 'prestage',
    STAGED: 'staged',
    COUNTDOWN: 'countdown',
    RACING: 'racing',
    FINISHED: 'finished',
    FALSE_START: 'false_start'
};

class DragGame {
    constructor() {
        this.state = GameState.IDLE;
        this.distance = 0;
        this.velocity = 0;
        this.acceleration = 0;
        this.rpm = CAR_CONFIG.idleRPM;
        this.gear = 0; // 0 = neutral, 1-6 = gears
        this.throttle = 0;
        this.brake = 0;
        this.clutchEngaged = true;
        this.elapsedTime = 0;
        this.reactionTime = null;
        this.greenLightTime = null;
        this.topSpeed = 0;
        this.bestET = null;
        
        this.countdownTimer = null;
        this.amberLights = [];
        
        this.keys = {
            throttle: false,
            brake: false
        };
        
        this.initThreeJS();
        this.initScene();
        this.setupEventListeners();
        this.updateUI();
        this.animate();
    }
    
    initThreeJS() {
        this.container = document.getElementById('canvas-container');
        
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87ceeb);
        this.scene.fog = new THREE.Fog(0x87ceeb, 100, 500);
        
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(-5, 3, -8);
        this.camera.lookAt(5, 1, 0);
        
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.container.appendChild(this.renderer.domElement);
        
        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(-10, 20, -10);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 100;
        directionalLight.shadow.camera.left = -50;
        directionalLight.shadow.camera.right = 50;
        directionalLight.shadow.camera.top = 50;
        directionalLight.shadow.camera.bottom = -50;
        this.scene.add(directionalLight);
    }
    
    initScene() {
        // Track surface
        const trackGeometry = new THREE.PlaneGeometry(20, RACE_DISTANCE + 100);
        const trackMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x333333,
            roughness: 0.9
        });
        this.track = new THREE.Mesh(trackGeometry, trackMaterial);
        this.track.rotation.x = -Math.PI / 2;
        this.track.position.z = RACE_DISTANCE / 2 - 50;
        this.track.receiveShadow = true;
        this.scene.add(this.track);
        
        // Starting line
        const startLineGeometry = new THREE.PlaneGeometry(20, 2);
        const startLineMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const startLine = new THREE.Mesh(startLineGeometry, startLineMaterial);
        startLine.rotation.x = -Math.PI / 2;
        startLine.position.set(0, 0.01, -50);
        this.scene.add(startLine);
        
        // Finish line
        const finishLineGeometry = new THREE.PlaneGeometry(20, 2);
        const finishLineMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xffffff,
            transparent: true,
            opacity: 0.8
        });
        const finishLine = new THREE.Mesh(finishLineGeometry, finishLineMaterial);
        finishLine.rotation.x = -Math.PI / 2;
        finishLine.position.set(0, 0.01, RACE_DISTANCE - 50);
        this.scene.add(finishLine);
        
        // Finish line checkerboard pattern
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 2; j++) {
                const checkGeometry = new THREE.PlaneGeometry(5, 1);
                const checkMaterial = new THREE.MeshBasicMaterial({ 
                    color: (i + j) % 2 === 0 ? 0xffffff : 0x000000 
                });
                const check = new THREE.Mesh(checkGeometry, checkMaterial);
                check.rotation.x = -Math.PI / 2;
                check.position.set(-5 + i * 5, 0.02, RACE_DISTANCE - 50 + j * 1 - 0.5);
                this.scene.add(check);
            }
        }
        
        // Distance markers every 66 feet (1/20th mile)
        for (let i = 1; i < 20; i++) {
            const markerDist = i * 66 * FEET_TO_METERS;
            const markerGeometry = new THREE.PlaneGeometry(2, 0.5);
            const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
            const marker = new THREE.Mesh(markerGeometry, markerMaterial);
            marker.rotation.x = -Math.PI / 2;
            marker.position.set(8, 0.01, markerDist - 50);
            this.scene.add(marker);
            
            // Add distance number
            this.addDistanceMarker(i * 66, markerDist);
        }
        
        // Create car
        this.createCar();
        
        // Christmas tree
        this.createChristmasTree();
        
        // Environment
        this.createEnvironment();
    }
    
    addDistanceMarker(feet, position) {
        // Simple visual marker - could be enhanced with text
        const numGeometry = new THREE.BoxGeometry(1, 1, 0.2);
        const numMaterial = new THREE.MeshStandardMaterial({ color: 0xffff00 });
        const num = new THREE.Mesh(numGeometry, numMaterial);
        num.position.set(10, 1, position - 50);
        this.scene.add(num);
    }
    
    createCar() {
        this.carGroup = new THREE.Group();
        
        // Car body
        const bodyGeometry = new THREE.BoxGeometry(2, 0.8, 4.5);
        const bodyMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xff4400,
            metalness: 0.6,
            roughness: 0.4
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 0.8;
        body.castShadow = true;
        this.carGroup.add(body);
        
        // Car cabin
        const cabinGeometry = new THREE.BoxGeometry(1.8, 0.6, 2.5);
        const cabinMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x222222,
            metalness: 0.8,
            roughness: 0.2
        });
        const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
        cabin.position.set(0, 1.5, -0.3);
        cabin.castShadow = true;
        this.carGroup.add(cabin);
        
        // Wheels
        const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
        const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x111111 });
        
        const wheelPositions = [
            [-1, 0.4, 1.5],
            [1, 0.4, 1.5],
            [-1, 0.4, -1.5],
            [1, 0.4, -1.5]
        ];
        
        this.wheels = [];
        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(...pos);
            wheel.castShadow = true;
            this.carGroup.add(wheel);
            this.wheels.push(wheel);
        });
        
        // Rear tires (bigger for drag car look)
        const rearTireGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.4, 16);
        const rearTireMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
        
        this.rearTires = [];
        [-1, 1].forEach(x => {
            const tire = new THREE.Mesh(rearTireGeometry, rearTireMaterial);
            tire.rotation.z = Math.PI / 2;
            tire.position.set(x, 0.5, 1.6);
            tire.castShadow = true;
            this.carGroup.add(tire);
            this.rearTires.push(tire);
        });
        
        // Racing stripe
        const stripeGeometry = new THREE.PlaneGeometry(0.3, 4.5);
        const stripeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
        stripe.rotation.x = -Math.PI / 2;
        stripe.position.set(0, 1.21, 0);
        this.carGroup.add(stripe);
        
        this.carGroup.position.set(0, 0, -50);
        this.scene.add(this.carGroup);
    }
    
    createChristmasTree() {
        this.treeGroup = new THREE.Group();
        
        // Pole
        const poleGeometry = new THREE.CylinderGeometry(0.15, 0.15, 4, 8);
        const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });
        const pole = new THREE.Mesh(poleGeometry, poleMaterial);
        pole.position.y = 2;
        this.treeGroup.add(pole);
        
        // Light positions (from top to bottom)
        const lightColors = [0xffff00, 0xffff00, 0xffff00, 0xffff00, 0x00ff00, 0xff0000];
        const lightNames = ['prestage', 'stage', 'amber1', 'amber2', 'amber3', 'green', 'red'];
        const yPositions = [3.5, 3.0, 2.5, 2.0, 1.5, 1.0, 0.5];
        
        this.treeLights = {};
        
        yPositions.forEach((y, i) => {
            if (i >= lightColors.length) return;
            
            const lightGeometry = new THREE.SphereGeometry(0.15, 16, 16);
            const offMaterial = new THREE.MeshBasicMaterial({ color: 0x333333 });
            const onMaterial = new THREE.MeshBasicMaterial({ color: lightColors[i] });
            
            const lightOff = new THREE.Mesh(lightGeometry, offMaterial);
            const lightOn = new THREE.Mesh(lightGeometry, onMaterial);
            lightOn.visible = false;
            
            lightOff.position.set(0.4, y, 0);
            lightOn.position.set(0.4, y, 0);
            
            this.treeGroup.add(lightOff);
            this.treeGroup.add(lightOn);
            
            this.treeLights[lightNames[i]] = { off: lightOff, on: lightOn };
        });
        
        this.treeGroup.position.set(-8, 0, -52);
        this.scene.add(this.treeGroup);
    }
    
    createEnvironment() {
        // Sky gradient is handled by fog and background color
        
        // Ground/grass areas
        const grassGeometry = new THREE.PlaneGeometry(200, RACE_DISTANCE + 200);
        const grassMaterial = new THREE.MeshStandardMaterial({ color: 0x228822 });
        const grass = new THREE.Mesh(grassGeometry, grassMaterial);
        grass.rotation.x = -Math.PI / 2;
        grass.position.y = -0.1;
        grass.position.z = RACE_DISTANCE / 2 - 50;
        this.scene.add(grass);
        
        // Simple grandstands
        for (let side of [-1, 1]) {
            const standGeometry = new THREE.BoxGeometry(3, 4, 50);
            const standMaterial = new THREE.MeshStandardMaterial({ color: 0x666666 });
            const stand = new THREE.Mesh(standGeometry, standMaterial);
            stand.position.set(side * 15, 2, RACE_DISTANCE / 2 - 50);
            stand.castShadow = true;
            this.scene.add(stand);
        }
        
        // Starting gantry
        const gantryGeometry = new THREE.BoxGeometry(25, 1, 1);
        const gantryMaterial = new THREE.MeshStandardMaterial({ color: 0xff6600 });
        const gantry = new THREE.Mesh(gantryGeometry, gantryMaterial);
        gantry.position.set(0, 4, -50);
        this.scene.add(gantry);
        
        const gantryLeg1 = new THREE.Mesh(new THREE.BoxGeometry(1, 4, 1), gantryMaterial);
        gantryLeg1.position.set(-12, 2, -50);
        this.scene.add(gantryLeg1);
        
        const gantryLeg2 = new THREE.Mesh(new THREE.BoxGeometry(1, 4, 1), gantryMaterial);
        gantryLeg2.position.set(12, 2, -50);
        this.scene.add(gantryLeg2);
    }
    
    setupEventListeners() {
        window.addEventListener('resize', () => this.onWindowResize());
        
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        document.addEventListener('keyup', (e) => this.handleKeyUp(e));
    }
    
    handleKeyDown(e) {
        switch(e.code) {
            case 'KeyW':
            case 'ArrowUp':
                this.keys.throttle = true;
                break;
            case 'KeyS':
            case 'ArrowDown':
                this.keys.brake = true;
                break;
            case 'ShiftLeft':
            case 'ShiftRight':
                if (this.state === GameState.RACING || this.state === GameState.FINISHED) {
                    this.shiftUp();
                }
                break;
            case 'ControlLeft':
            case 'ControlRight':
                if (this.state === GameState.RACING || this.state === GameState.FINISHED) {
                    this.shiftDown();
                }
                break;
            case 'KeyN':
                this.gear = 0;
                this.updateUI();
                break;
            case 'KeyR':
                this.restartRace();
                break;
        }
    }
    
    handleKeyUp(e) {
        switch(e.code) {
            case 'KeyW':
            case 'ArrowUp':
                this.keys.throttle = false;
                break;
            case 'KeyS':
            case 'ArrowDown':
                this.keys.brake = false;
                break;
        }
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    restartRace() {
        this.state = GameState.IDLE;
        this.distance = 0;
        this.velocity = 0;
        this.acceleration = 0;
        this.rpm = CAR_CONFIG.idleRPM;
        this.gear = 0;
        this.throttle = 0;
        this.brake = 0;
        this.elapsedTime = 0;
        this.reactionTime = null;
        this.greenLightTime = null;
        this.topSpeed = 0;
        
        this.carGroup.position.z = -50;
        this.carGroup.rotation.y = 0;
        
        // Reset lights
        this.setAllLights(false);
        
        this.showMessage('DRAG RACING', 'Press R to Start Race');
        this.updateUI();
    }
    
    setAllLights(off) {
        Object.values(this.treeLights).forEach(light => {
            light.on.visible = !off;
            light.off.visible = off;
        });
    }
    
    startRaceSequence() {
        if (this.state !== GameState.IDLE) return;
        
        this.state = GameState.PRESTAGE;
        this.showMessage('PRESTAGE', 'Roll forward to the line');
        
        // Auto-stage after a moment or when player rolls forward
        setTimeout(() => {
            if (this.state === GameState.PRESTAGE && this.distance < 5) {
                this.stageCar();
            }
        }, 1000);
    }
    
    stageCar() {
        this.state = GameState.STAGED;
        this.treeLights.prestage.on.visible = true;
        this.treeLights.prestage.off.visible = false;
        this.treeLights.stage.on.visible = true;
        this.treeLights.stage.off.visible = false;
        this.showMessage('STAGED', 'Ready for countdown...');
        
        // Start countdown after staging
        setTimeout(() => this.startCountdown(), 500 + Math.random() * 1000);
    }
    
    startCountdown() {
        if (this.state !== GameState.STAGED) return;
        
        this.state = GameState.COUNTDOWN;
        this.showMessage('GET READY!', '');
        
        const amberDelay = 500; // ms between lights
        const greenDelay = 500; // ms after last amber
        
        this.amberLights = ['amber1', 'amber2', 'amber3'];
        let currentTime = 0;
        
        this.amberLights.forEach((light, index) => {
            setTimeout(() => {
                if (this.state === GameState.COUNTDOWN) {
                    this.treeLights[light].on.visible = true;
                    this.treeLights[light].off.visible = false;
                }
            }, currentTime);
            currentTime += amberDelay;
        });
        
        // Green light
        setTimeout(() => {
            if (this.state === GameState.COUNTDOWN) {
                this.greenLightTime = performance.now();
                this.treeLights.green.on.visible = true;
                this.treeLights.green.off.visible = false;
                this.state = GameState.RACING;
                this.showMessage('', '');
                
                // Check for reaction time on next frame
                this.checkReactionTime();
            }
        }, currentTime + greenDelay);
    }
    
    checkReactionTime() {
        const checkInterval = setInterval(() => {
            if (this.state === GameState.RACING && this.throttle > 0.1) {
                this.reactionTime = (performance.now() - this.greenLightTime) / 1000;
                clearInterval(checkInterval);
                
                const rtElement = document.getElementById('reaction-time');
                rtElement.textContent = `Reaction: ${this.reactionTime.toFixed(3)}s`;
                rtElement.classList.remove('hidden');
                
                if (this.reactionTime < 0.5) {
                    rtElement.style.color = '#00ff00';
                } else if (this.reactionTime < 0.7) {
                    rtElement.style.color = '#ffff00';
                } else {
                    rtElement.style.color = '#ff6600';
                }
            } else if (this.state !== GameState.RACING) {
                clearInterval(checkInterval);
            }
        }, 10);
    }
    
    shiftUp() {
        if (this.gear < CAR_CONFIG.gearRatios.length) {
            this.gear++;
            // RPM drop on upshift
            if (this.gear > 0 && this.gear <= CAR_CONFIG.gearRatios.length) {
                const ratioDrop = CAR_CONFIG.gearRatios[this.gear - 1] / CAR_CONFIG.gearRatios[this.gear - 2];
                this.rpm = Math.max(CAR_CONFIG.idleRPM, this.rpm * ratioDrop);
            }
            this.updateUI();
        }
    }
    
    shiftDown() {
        if (this.gear > 1) {
            this.gear--;
            // RPM increase on downshift
            if (this.gear > 0) {
                const ratioIncrease = CAR_CONFIG.gearRatios[this.gear - 2] / CAR_CONFIG.gearRatios[this.gear - 1];
                this.rpm = Math.min(CAR_CONFIG.maxRPM, this.rpm * ratioIncrease);
            }
            this.updateUI();
        }
    }
    
    updatePhysics(deltaTime) {
        if (this.state !== GameState.RACING && this.state !== GameState.FINISHED) {
            // Allow slight movement in prestage/stage
            if (this.keys.throttle && this.velocity < 2) {
                this.velocity += 0.5 * deltaTime;
            }
            
            // Auto-stage if we move forward slightly
            if (this.state === GameState.PRESTAGE && this.velocity > 0) {
                this.distance += this.velocity * deltaTime;
                if (this.distance > 2) {
                    this.distance = 2;
                    this.velocity = 0;
                    this.stageCar();
                }
            }
            
            this.carGroup.position.z = -50 + this.distance;
            return;
        }
        
        // Throttle input
        const targetThrottle = this.keys.throttle ? 1 : 0;
        this.throttle += (targetThrottle - this.throttle) * deltaTime * 5;
        
        // Brake input
        const targetBrake = this.keys.brake ? 1 : 0;
        this.brake += (targetBrake - this.brake) * deltaTime * 5;
        
        // Calculate forces
        let drivingForce = 0;
        
        if (this.gear > 0 && this.clutchEngaged) {
            // Engine torque based on RPM (simplified power curve)
            const rpmRatio = (this.rpm - CAR_CONFIG.idleRPM) / (CAR_CONFIG.maxRPM - CAR_CONFIG.idleRPM);
            const torqueCurve = Math.sin(rpmRatio * Math.PI) * 0.8 + 0.2; // Bell curve
            const engineTorque = (CAR_CONFIG.enginePower / (CAR_CONFIG.maxRPM * Math.PI / 30)) * torqueCurve;
            
            const totalRatio = CAR_CONFIG.gearRatios[this.gear - 1] * CAR_CONFIG.finalDrive;
            const wheelTorque = engineTorque * totalRatio * this.throttle;
            drivingForce = wheelTorque / CAR_CONFIG.tireRadius;
        }
        
        // Aerodynamic drag
        const airDensity = 1.225;
        const dragForce = 0.5 * airDensity * CAR_CONFIG.dragCoefficient * CAR_CONFIG.frontalArea * this.velocity * Math.abs(this.velocity);
        
        // Rolling resistance
        const normalForce = CAR_CONFIG.mass * 9.81;
        const rollingForce = CAR_CONFIG.rollingResistance * normalForce * Math.sign(this.velocity || 1);
        
        // Braking force
        const brakingForce = this.brake * CAR_CONFIG.brakeForce * Math.sign(this.velocity || 1);
        
        // Net force
        const netForce = drivingForce - dragForce - rollingForce - brakingForce;
        
        // Acceleration
        this.acceleration = netForce / CAR_CONFIG.mass;
        
        // Update velocity
        this.velocity += this.acceleration * deltaTime;
        if (this.velocity < 0) this.velocity = 0;
        
        // Update distance
        this.distance += this.velocity * deltaTime;
        
        // Update RPM based on wheel speed and gear
        if (this.gear > 0 && this.clutchEngaged) {
            const wheelAngularVel = this.velocity / CAR_CONFIG.tireRadius;
            const engineAngularVel = wheelAngularVel * CAR_CONFIG.gearRatios[this.gear - 1] * CAR_CONFIG.finalDrive;
            this.rpm = Math.max(CAR_CONFIG.idleRPM, Math.min(CAR_CONFIG.maxRPM, engineAngularVel * 30 / Math.PI));
            
            // Auto-throttle blip on downshift could be added here
        } else {
            // Neutral or clutch disengaged - RPM drifts
            const targetIdleRPM = this.throttle > 0 ? CAR_CONFIG.maxRPM * 0.3 : CAR_CONFIG.idleRPM;
            this.rpm += (targetIdleRPM - this.rpm) * deltaTime * 2;
        }
        
        // Update car position
        this.carGroup.position.z = -50 + this.distance;
        
        // Wheel rotation
        const wheelRotation = this.distance / CAR_CONFIG.tireRadius;
        this.wheels.forEach(wheel => {
            wheel.rotation.x = wheelRotation;
        });
        this.rearTires.forEach(tire => {
            tire.rotation.x = wheelRotation;
        });
        
        // Track stats
        if (this.velocity > this.topSpeed) {
            this.topSpeed = this.velocity;
        }
        
        // Check finish line
        if (this.distance >= RACE_DISTANCE && this.state === GameState.RACING) {
            this.finishRace();
        }
        
        // Camera follow
        const cameraOffset = new THREE.Vector3(-8, 4, -10);
        const targetPosition = this.carGroup.position.clone().add(cameraOffset);
        this.camera.position.lerp(targetPosition, 0.1);
        this.camera.lookAt(this.carGroup.position.x + 5, this.carGroup.position.y + 1, this.carGroup.position.z);
    }
    
    finishRace() {
        this.state = GameState.FINISHED;
        
        // Turn off green, show results
        this.treeLights.green.on.visible = false;
        
        // Save best ET
        if (!this.bestET || this.elapsedTime < this.bestET) {
            this.bestET = this.elapsedTime;
        }
        
        const speedMPH = (this.topSpeed * 2.236936).toFixed(2);
        this.showMessage('FINISH!', `ET: ${this.elapsedTime.toFixed(3)}s | Speed: ${speedMPH} MPH`);
        
        // Hide reaction time after delay
        setTimeout(() => {
            document.getElementById('reaction-time').classList.add('hidden');
        }, 3000);
    }
    
    showMessage(main, sub) {
        document.getElementById('main-message').textContent = main;
        document.getElementById('sub-message').textContent = sub;
    }
    
    updateUI() {
        // Speed in MPH
        const speedMPH = this.velocity * 2.236936;
        document.getElementById('speed-value').textContent = speedMPH.toFixed(0);
        
        // Gear
        const gearDisplay = this.gear === 0 ? 'N' : this.gear.toString();
        document.getElementById('gear-value').textContent = gearDisplay;
        
        // RPM
        document.getElementById('rpm-value').textContent = this.rpm.toFixed(0);
        
        // Throttle bar
        document.getElementById('throttle-fill').style.width = `${this.throttle * 100}%`;
        
        // Stats
        const distanceFeet = this.distance / FEET_TO_METERS;
        document.getElementById('stat-distance').textContent = `${distanceFeet.toFixed(1)} ft`;
        
        if (this.state === GameState.RACING || this.state === GameState.FINISHED) {
            document.getElementById('stat-et').textContent = `${this.elapsedTime.toFixed(3)} s`;
        }
        
        if (this.bestET) {
            document.getElementById('stat-best-et').textContent = `${this.bestET.toFixed(3)} s`;
        }
        
        const topSpeedMPH = this.topSpeed * 2.236936;
        document.getElementById('stat-top-speed').textContent = `${topSpeedMPH.toFixed(1)} mph`;
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const deltaTime = Math.min(0.1, 1/60); // Cap delta time
        
        // Update elapsed time during race
        if (this.state === GameState.RACING) {
            this.elapsedTime += deltaTime;
        }
        
        this.updatePhysics(deltaTime);
        this.updateUI();
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    window.game = new DragGame();
});
