import { useRef, useLayoutEffect, useEffect } from 'react'
import { useGLTF, Environment, Float, Sparkles } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../store'
import { OPERATIONS } from '../data/operations'
import gsap from 'gsap'

// Preload models
useGLTF.preload('/models/forged.glb')
useGLTF.preload('/models/finished.glb')

export default function Experience() {
    const activeOpId = useStore((state) => state.activeOp)
    const activeOp = OPERATIONS.find(op => op.id === activeOpId) || OPERATIONS[0]

    const forgedRef = useRef()
    const finishedRef = useRef()
    const valtraSpotlight = useRef()
    const materialRef = useRef()

    const { camera } = useThree()

    // Load models
    const forgedModel = useGLTF('/models/forged.glb')
    const finishedModel = useGLTF('/models/finished.glb')

    // Initial Material Setup
    useLayoutEffect(() => {
        if (finishedModel.scene) {
            finishedModel.scene.traverse((child) => {
                if (child.isMesh) {
                    child.material = new THREE.MeshStandardMaterial({
                        color: '#aaaaaa',
                        metalness: 0.8,
                        roughness: 0.2,
                        envMapIntensity: 1.5,
                    })
                    materialRef.current = child.material
                }
            })
        }
    }, [finishedModel])

    // React to Operation Changes (Camera & Visual State)
    useEffect(() => {
        if (!activeOp) return

        // 1. Camera Movement
        const targetPos = activeOp.camPos || [0, 0, 5]
        gsap.to(camera.position, {
            x: targetPos[0],
            y: targetPos[1],
            z: targetPos[2],
            duration: 1.5,
            ease: "power2.inOut"
        })

        // 2. Visual State (Model Visibility & Highlight)
        // Default Reset
        if (materialRef.current) {
            gsap.to(materialRef.current.color, { r: 0.66, g: 0.66, b: 0.66, duration: 0.5 }) // Grey (#aaaaaa)
            gsap.to(materialRef.current.emissive, { r: 0, g: 0, b: 0, duration: 0.5 })
            materialRef.current.emissiveIntensity = 0
        }
        if (valtraSpotlight.current) {
            valtraSpotlight.current.intensity = 0
        }

        // Apply Specific States
        switch (activeOp.visualState) {
            case 'forged':
                // Logic handled in useFrame for visibility transition
                break

            case 'helical':
                // Spotlight on Helical Gear
                if (valtraSpotlight.current) {
                    valtraSpotlight.current.position.set(2, 2, 2)
                    valtraSpotlight.current.color.set('#ff9900')
                    valtraSpotlight.current.intensity = 20
                }
                break

            case 'hobbing':
                // Spotlight on Sync Gear
                if (valtraSpotlight.current) {
                    valtraSpotlight.current.position.set(2, 1, 3)
                    valtraSpotlight.current.color.set('#3b82f6') // Blue
                    valtraSpotlight.current.intensity = 20
                }
                break

            case 'heat_treatment':
                // Glowing Red Effect
                if (materialRef.current) {
                    gsap.to(materialRef.current.color, { r: 1, g: 0.2, b: 0, duration: 1 })
                    gsap.to(materialRef.current.emissive, { r: 1, g: 0.05, b: 0, duration: 1 })
                    materialRef.current.emissiveIntensity = 2
                }
                break

            case 'hard_turning':
                // Spotlight on Bore
                if (valtraSpotlight.current) {
                    valtraSpotlight.current.position.set(0, 0, 2)
                    valtraSpotlight.current.color.set('#00ff00') // Green
                    valtraSpotlight.current.intensity = 20
                }
                break

            case 'sandblasting':
                // Matte Grey / Rough
                if (materialRef.current) {
                    gsap.to(materialRef.current, { roughness: 0.9, metalness: 0.2, duration: 0.5 })
                    gsap.to(materialRef.current.color, { r: 0.5, g: 0.5, b: 0.5, duration: 0.5 })
                }
                break

            case 'phosphate':
                // Dark Grey / Black
                if (materialRef.current) {
                    gsap.to(materialRef.current.color, { r: 0.1, g: 0.1, b: 0.1, duration: 1 }) // Very Dark
                    gsap.to(materialRef.current, { roughness: 0.8, metalness: 0.1, duration: 1 })
                }
                break

            case 'validation':
                // Red line for profile error
                if (valtraSpotlight.current) {
                    valtraSpotlight.current.position.set(2, 0, 2)
                    valtraSpotlight.current.color.set('#ff0000') // Red
                    valtraSpotlight.current.intensity = 20
                }
                break
        }

    }, [activeOp, camera])


    useFrame((state, delta) => {
        // Continuous Rotation
        if (forgedRef.current) forgedRef.current.rotation.y += delta * 0.1
        if (finishedRef.current) finishedRef.current.rotation.y += delta * 0.1

        // Model Visibility Transition
        // If state is 'forged', show Forged. Else show Finished.
        const showForged = activeOp.visualState === 'forged'

        if (forgedRef.current && finishedRef.current) {
            forgedRef.current.visible = showForged
            finishedRef.current.visible = !showForged
        }
    })

    return (
        <>
            <Environment preset="warehouse" />

            <spotLight
                ref={valtraSpotlight}
                angle={0.2}
                penumbra={1}
                castShadow
            />

            {/* Particles only active during heat treatment step */}
            {activeOp.visualState === 'heat_treatment' && (
                <Sparkles
                    count={100}
                    scale={4}
                    size={4}
                    speed={0.4}
                    opacity={0.5}
                    color="#ff3300"
                />
            )}

            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <primitive
                    object={forgedModel.scene}
                    ref={forgedRef}
                    scale={1.5}
                    position={[0, -0.5, 0]}
                    rotation={[0.5, 0, 0]}
                />

                <primitive
                    object={finishedModel.scene}
                    ref={finishedRef}
                    scale={1.5}
                    position={[0, -0.5, 0]}
                    rotation={[0.5, 0, 0]}
                />
            </Float>
        </>
    )
}
