import { useState } from "react"
import { BarcodeScanningResult } from "expo-camera"
import { Barcode } from "../types/Barcode"

export function useBarcoder() {
    const [barcode, setBarcode] = useState<Barcode | null>(null)
    const [isReading, setIsReading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null);


    const onBarcodeScanned = (result: BarcodeScanningResult) => {
        if (isReading) return

        if (!result.data) {
            setError("The barcode could not be read.")
            return
        }

        setBarcode({ text: result.data })
        setError(null)
        setIsReading(true)
    }

    const scanAgain = () => {
        setBarcode(null)
        setError(null)
        setIsReading(false)
    }

    return {
        barcode,
        isReading,
        error,
        onBarcodeScanned,
        scanAgain,
    }
}