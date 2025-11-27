import React, { useState } from 'react';
import { 
  Container, 
  Title, 
  Button, 
  Accordion, 
  TextInput, 
  Textarea,
  Group,
  Stack,
  Paper,
  Modal,
  Text,
  Loader,
  Center,
  ActionIcon,
  Flex,
  Badge,
  Box,
  ThemeIcon,
  Divider,
  Card,
  rem
} from '@mantine/core';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { IconEdit, IconTrash, IconPlus, IconHelp, IconSparkles, IconSearch } from '@tabler/icons-react';
import { useSelector } from 'react-redux';
import axios from 'axios';

const API = 'https://faq-crud.onrender.com/api/faqs';

const Homepage = () => {
  const [opened, setOpened] = useState(false);
  const [editId, setEditId] = useState(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const { isAuth, user } = useSelector(state => state.auth);
  const queryClient = useQueryClient();

  const { data: faqs = [], isLoading } = useQuery({
    queryKey: ['faqs'],
    queryFn: async () => {
      const { data } = await axios.get(API);
      return Array.isArray(data) ? data : data.data || [];
    }
  });

  const createMutation = useMutation({
    mutationFn: async (newFaq) => {
      const { data } = await axios.post(API, newFaq);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['faqs']);
      handleClose();
    }
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }) => {
      const response = await axios.put(`${API}/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['faqs']);
      handleClose();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const { data } = await axios.delete(`${API}/${id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['faqs']);
    }
  });

  const handleSubmit = () => {
    if (!question.trim() || !answer.trim()) return;

    const faqData = { question: question.trim(), answer: answer.trim() };

    if (editId) {
      updateMutation.mutate({ id: editId, data: faqData });
    } else {
      createMutation.mutate(faqData);
    }
  };

  const handleEdit = (faq) => {
    setEditId(faq.id);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setOpened(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Sen ochirmoqchimisan?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleClose = () => {
    setOpened(false);
    setEditId(null);
    setQuestion('');
    setAnswer('');
  };

  const handleAddNew = () => {
    setEditId(null);
    setQuestion('');
    setAnswer('');
    setOpened(true);
  };

  const filteredFaqs = faqs.filter(faq => 
    faq.question?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <Center h="100vh">
        <Stack align="center" spacing="md">
          <Loader size="xl" variant="dots" />
          <Text color="dimmed">FAQ'lar yuklanmoqda...</Text>
        </Stack>
      </Center>
    );
  }

  return (
    <Box
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh',
        paddingTop: rem(60),
        paddingBottom: rem(60)
      }}
    >
      <Container size="md">
        <Stack spacing="xl">
          {/* Hero Section */}
          <Paper
            radius="xl"
            p="xl"
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}
          >
            <Stack spacing="lg">
              <Flex justify="space-between" align="center" wrap="wrap" gap="md">
                <Flex align="center" gap="md">
                  <ThemeIcon size="xl" radius="xl" variant="gradient" gradient={{ from: 'blue', to: 'cyan' }}>
                    <IconHelp size={28} />
                  </ThemeIcon>
                  <Box>
                    <Title 
                      order={1}
                      style={{
                        background: 'linear-gradient(45deg, #667eea, #764ba2)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                      }}
                    >
                      Faq Crud Login
                    </Title>
                    <Text size="sm" color="dimmed">
                      Crud Login
                    </Text>
                  </Box>
                </Flex>
                
                {isAuth && user && (
                  <Flex gap="md" align="center">
                    <Badge 
                      size="lg" 
                      variant="gradient" 
                      gradient={{ from: 'teal', to: 'lime' }}
                      leftSection={<IconSparkles size={14} />}
                    >
                      Admin: {user.name}
                    </Badge>
                    <Button 
                      leftSection={<IconPlus size={18} />}
                      variant="gradient"
                      gradient={{ from: 'blue', to: 'cyan' }}
                      onClick={handleAddNew}
                      radius="xl"
                      size="md"
                    >
                      Yangi qo'shish
                    </Button>
                  </Flex>
                )}
              </Flex>

              <Divider />

              {/* Search Bar */}
              <TextInput
                placeholder="FAQ'larni qidiring..."
                size="md"
                radius="xl"
                leftSection={<IconSearch size={18} />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                styles={{
                  input: {
                    border: '2px solid #e9ecef',
                    '&:focus': {
                      borderColor: '#667eea'
                    }
                  }
                }}
              />
            </Stack>
          </Paper>

          {/* FAQ Content */}
          {filteredFaqs.length === 0 ? (
            <Card
              radius="xl"
              p="xl"
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                textAlign: 'center'
              }}
            >
              <Stack align="center" spacing="md">
                <ThemeIcon size={80} radius="xl" variant="light" color="gray">
                  <IconHelp size={40} />
                </ThemeIcon>
                <Text size="lg" weight={500} color="dimmed">
                  {searchQuery ? 'Qidiruv natijasi topilmadi' : 'Hozircha FAQ mavjud emas'}
                </Text>
                <Text size="sm" color="dimmed">
                  {searchQuery ? 'Boshqa kalit' : 'Birinchi  bosing'}
                </Text>
              </Stack>
            </Card>
          ) : (
            <Paper
              radius="xl"
              p="md"
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <Accordion 
                variant="separated"
                radius="lg"
                styles={{
                  item: {
                    border: '1px solid #e9ecef',
                    marginBottom: rem(12),
                    '&[data-active]': {
                      borderColor: '#667eea',
                      boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)'
                    }
                  },
                  control: {
                    padding: rem(20),
                    '&:hover': {
                      backgroundColor: '#f8f9fa'
                    }
                  },
                  panel: {
                    padding: rem(20),
                    paddingTop: 0
                  }
                }}
              >
                {filteredFaqs.map((faq, index) => (
                  <Accordion.Item key={faq.id} value={faq.id.toString()}>
                    <Accordion.Control>
                      <Flex gap="md" align="center">
                        <Badge 
                          size="lg" 
                          variant="gradient" 
                          gradient={{ from: 'blue', to: 'cyan' }}
                          circle
                        >
                          {index + 1}
                        </Badge>
                        <Text weight={500} size="md">
                          {faq.question || 'No title'}
                        </Text>
                      </Flex>
                    </Accordion.Control>
                    <Accordion.Panel>
                      <Stack spacing="md">
                        <Paper p="md" radius="md" style={{ backgroundColor: '#f8f9fa' }}>
                          <Text color="dimmed" style={{ lineHeight: 1.6 }}>
                            {faq.answer || 'No content'}
                          </Text>
                        </Paper>
                        {isAuth && (
                          <Group spacing="xs">
                            <ActionIcon 
                              size="lg"
                              color="blue" 
                              variant="light"
                              radius="md"
                              onClick={() => handleEdit(faq)}
                            >
                              <IconEdit size={18} />
                            </ActionIcon>
                            <ActionIcon 
                              size="lg"
                              color="red" 
                              variant="light"
                              radius="md"
                              onClick={() => handleDelete(faq.id)}
                              loading={deleteMutation.isLoading}
                            >
                              <IconTrash size={18} />
                            </ActionIcon>
                          </Group>
                        )}
                      </Stack>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Paper>
          )}

          {/* Stats Footer */}
          {faqs.length > 0 && (
            <Paper
              radius="xl"
              p="md"
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <Flex justify="center" gap="xl">
                <Stack spacing={4} align="center">
                  <Text size="xl" weight={700} color="blue">
                    {faqs.length}
                  </Text>
                  <Text size="sm" color="dimmed">
                    Jami FAQ
                  </Text>
                </Stack>
                {searchQuery && (
                  <>
                    <Divider orientation="vertical" />
                    <Stack spacing={4} align="center">
                      <Text size="xl" weight={700} color="teal">
                        {filteredFaqs.length}
                      </Text>
                      <Text size="sm" color="dimmed">
                        Topildi
                      </Text>
                    </Stack>
                  </>
                )}
              </Flex>
            </Paper>
          )}
        </Stack>
      </Container>

      {/* Modal */}
      <Modal
        opened={opened}
        onClose={handleClose}
        title={
          <Flex align="center" gap="sm">
            <ThemeIcon variant="gradient" gradient={{ from: 'blue', to: 'cyan' }} radius="xl">
              {editId ? <IconEdit size={18} /> : <IconPlus size={18} />}
            </ThemeIcon>
            <Text weight={600} size="lg">
              {editId ? 'FAQ Tahrirlash' : 'Yangi FAQ Qo\'shish'}
            </Text>
          </Flex>
        }
        centered
        radius="lg"
        size="md"
      >
        <Stack spacing="md">
          <TextInput
            label="Savol"
            placeholder="Savolingizni kiriting"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
            radius="md"
            size="md"
            styles={{
              input: {
                border: '2px solid #e9ecef',
                '&:focus': {
                  borderColor: '#667eea'
                }
              }
            }}
          />
          <Textarea
            label="Javob"
            placeholder="Javobni kiriting"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            minRows={4}
            required
            radius="md"
            size="md"
            styles={{
              input: {
                border: '2px solid #e9ecef',
                '&:focus': {
                  borderColor: '#667eea'
                }
              }
            }}
          />
          <Group justify="flex-end" mt="md">
            <Button 
              variant="subtle" 
              onClick={handleClose}
              radius="md"
            >
              Bekor qilish
            </Button>
            <Button 
              onClick={handleSubmit}
              loading={createMutation.isLoading || updateMutation.isLoading}
              variant="gradient"
              gradient={{ from: 'blue', to: 'cyan' }}
              radius="md"
            >
              {editId ? 'Saqlash' : 'Yaratish'}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Box>
  );
};

export default Homepage;