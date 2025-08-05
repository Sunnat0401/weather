import { motion } from 'framer-motion'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from './Button'
import { Card, CardContent } from './Card'

export function ErrorMessage({ 
  title = "Xatolik yuz berdi", 
  message = "Iltimos, keyinroq qaytadan urinib ko'ring", 
  onRetry,
  className 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={className}
    >
      <Card className="border-destructive/20 bg-destructive/5">
        <CardContent className="flex flex-col items-center justify-center p-8 space-y-4">
          <AlertCircle className="h-12 w-12 text-destructive" />
          <div className="text-center">
            <h3 className="text-lg font-semibold text-destructive">{title}</h3>
            {message && (
              <p className="text-sm text-muted-foreground mt-2">{message}</p>
            )}
          </div>
          {onRetry && (
            <Button 
              onClick={onRetry} 
              variant="outline"
              className="mt-4"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Qaytadan Urinish
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
