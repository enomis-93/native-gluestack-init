/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { Box } from './components/ui/box';
import { Heading } from './components/ui/heading';
import { Text } from './components/ui/text';
import { Button, ButtonText } from './components/ui/button';
import { Modal, ModalBackdrop, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader } from './components/ui/modal';
import { useState } from 'react';
import { CloseIcon, Icon } from './components/ui/icon';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [showModal, setShowModal] = useState(false);

  return (
    
    <GluestackUIProvider mode="dark">
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Box className={`flex-1 justify-center items-center ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
        <Box className='mb-2'>
          <Heading size="xl">
            Welcome to Gluestack!
          </Heading>
        </Box>
        <Box className='mb-6'>
          <Text size="md">
            This is a simple page using Gluestack UI components.
          </Text>
        </Box>
         <Button onPress={() => setShowModal(true)}>
        <ButtonText>Open Modal</ButtonText>
      </Button>
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
        }}
        size="lg"
      >
        <ModalBackdrop />
        <ModalContent>
          <ModalHeader>
            <Heading size="lg">Modal Title</Heading>
            <ModalCloseButton>
              <Icon as={CloseIcon} />
            </ModalCloseButton>
          </ModalHeader>
          <ModalBody>
            <Text>This is the modal body. You can add any content here.</Text>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="outline"
              action="secondary"
              className="mr-3"
              onPress={() => {
                setShowModal(false);
              }}
            >
              <ButtonText>Cancel</ButtonText>
            </Button>
            <Button
              onPress={() => {
                setShowModal(false);
              }}
            >
              <ButtonText>Save</ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      </Box>
    </GluestackUIProvider>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
