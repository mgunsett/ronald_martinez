import { Box, Flex, Image, Modal, ModalBody, ModalCloseButton, ModalContent, ModalOverlay, Text } from '@chakra-ui/react'
import { FaInstagram } from 'react-icons/fa'

// Modal que reproduce un reel de Instagram en la misma página con el embed
// oficial (instagram.com/reel/{id}/embed). Si el reel todavía no tiene url,
// muestra la portada y el botón para ir al perfil.

const C = { card: '#0B1626', line: 'rgba(255,255,255,0.08)', gold: '#D4A84B', soft: '#C3CFDD' }

// https://www.instagram.com/reel/ABC123/?igsh=... → https://www.instagram.com/reel/ABC123/embed
function embedUrl(url = '') {
  const m = url.match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p|tv)\/([^/?#]+)/)
  if (!m) return null
  const kind = m[1] === 'reels' ? 'reel' : m[1]
  return `https://www.instagram.com/${kind}/${m[2]}/embed`
}

export function ReelModal({ reel, isOpen, onClose, profileUrl }) {
  const src = embedUrl(reel?.url)
  const href = reel?.url || profileUrl

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered size="md" motionPreset="scale">
      <ModalOverlay bg="rgba(5,11,20,0.85)" backdropFilter="blur(6px)" />
      <ModalContent bg={C.card} color="white" border={`1px solid ${C.line}`} borderRadius="2xl" overflow="hidden"
        mx={4} maxW={{ base: 'calc(100vw - 32px)', md: 'sm' }}>
        <ModalCloseButton zIndex={3} bg="rgba(5,11,20,0.6)" borderRadius="full" _hover={{ bg: 'rgba(5,11,20,0.85)' }} />
        <ModalBody p={0}>
          <Box position="relative" bg="#000" sx={{ aspectRatio: src ? '9 / 15' : '9 / 16' }} maxH="75vh" mx="auto">
            {src ? (
              <Box as="iframe" src={src} title={`Reel: ${reel?.title}`} allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen loading="lazy" position="absolute" inset={0} w="100%" h="100%" border={0} bg="white" />
            ) : (
              <Image src={reel?.cover} alt="" position="absolute" inset={0} w="100%" h="100%" objectFit="cover" />
            )}
          </Box>
          <Flex align="center" justify="space-between" gap={3} px={5} py={4}>
            <Box minW={0}>
              <Text fontFamily="heading" fontSize="2xl" lineHeight={1} textTransform="uppercase" noOfLines={1}>{reel?.title}</Text>
              <Text mt={1} fontFamily="mono" fontWeight={700} fontSize="xs" letterSpacing="0.16em" textTransform="uppercase" color={C.soft}>
                {reel?.club}
              </Text>
            </Box>
            <Flex as="a" href={href} target="_blank" rel="noopener noreferrer" align="center" gap={2} flexShrink={0}
              px={4} py={2} borderRadius="full" bg={C.gold} color="#050B14" fontFamily="mono" fontWeight={700}
              fontSize="xs" letterSpacing="0.14em" textTransform="uppercase" _hover={{ opacity: 0.9 }}>
              <Box as={FaInstagram} aria-hidden="true" boxSize={4} />
              Abrir
            </Flex>
          </Flex>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}
