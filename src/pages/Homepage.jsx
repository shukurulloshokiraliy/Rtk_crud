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
  Flex
} from '@mantine/core';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { IconEdit, IconTrash, IconPlus } from '@tabler/icons-react';
import axios from 'axios';

const API = 'https://faq-crud.onrender.com/api/faqs';

const Homepage = () => {
  const [opened, setOpened] = useState(false);
  const [editId, setEditId] = useState(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  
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

  if (isLoading) {
    return (
      <Center h="100vh">
        <Loader size="xl" />
      </Center>
    );
  }

  return (
    <Container size="md" py="xl">
      <Stack spacing="xl">
        <Flex justify="space-between" align="center">
          <Title order={1} color="blue">FAQ Bo'limi</Title>
          <Button 
            leftIcon={<IconPlus size={18} />} 
            onClick={handleAddNew}
          >
            Yangi qo'shish
          </Button>
        </Flex>

        {faqs.length === 0 ? (
          <Paper p="xl" withBorder>
            <Text align="center" color="dimmed">
              Hozircha FAQ mavjud emas
            </Text>
          </Paper>
        ) : (
          <Accordion variant="separated">
            {faqs.map((faq) => (
              <Accordion.Item key={faq.id} value={faq.id.toString()}>
                <Accordion.Control>
                  <Text weight={500}>{faq.question || 'No title'}</Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Stack spacing="sm">
                    <Text>{faq.answer || 'No content'}</Text>
                    <Group spacing="xs">
                      <ActionIcon 
                        color="blue" 
                        variant="light"
                        onClick={() => handleEdit(faq)}
                      >
                        <IconEdit size={18} />
                      </ActionIcon>
                      <ActionIcon 
                        color="red" 
                        variant="light"
                        onClick={() => handleDelete(faq.id)}
                        loading={deleteMutation.isLoading}
                      >
                        <IconTrash size={18} />
                      </ActionIcon>
                    </Group>
                  </Stack>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        )}
      </Stack>

      <Modal
        opened={opened}
        onClose={handleClose}
        title={editId ? 'FAQ Tahrirlash' : 'Yangi FAQ Qo\'shish'}
        centered
      >
        <Stack spacing="md">
          <TextInput
            label="Savol"
            placeholder="Savolingizni kiriting"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />
          <Textarea
            label="Javob"
            placeholder="Javobni kiriting"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            minRows={3}
            required
          />
          <Group position="right" mt="md">
            <Button variant="subtle" onClick={handleClose}>
              Bekor qilish
            </Button>
            <Button 
              onClick={handleSubmit}
              loading={createMutation.isLoading || updateMutation.isLoading}
            >
              {editId ? 'Saqlash' : 'Yaratish'}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Container>
  );
};

export default Homepage;