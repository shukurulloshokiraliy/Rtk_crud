import React from 'react';
import { Container, Group, Text, ActionIcon, Stack, Divider, Box } from '@mantine/core';
import { IconBrandGithub, IconBrandTwitter, IconBrandLinkedin, IconMail } from '@tabler/icons-react';

const Footer = () => {
  const footerStyles = {
    footer: {
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(147, 197, 253, 0.08) 100%)',
      backdropFilter: 'blur(10px)',
      borderTop: '1px solid rgba(59, 130, 246, 0.2)',
      marginTop: 'auto',
      position: 'relative',
      overflow: 'hidden'
    },
    floatingShape: {
      position: 'absolute',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(147, 197, 253, 0.15))',
      animation: 'float 20s infinite ease-in-out'
    },
    linkHover: {
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'inline-block',
    }
  };

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(30px, -30px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(40px, 10px) scale(1.05); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .footer-link:hover {
          color: #3b82f6 !important;
          transform: translateX(5px);
        }

        .social-icon:hover {
          background: linear-gradient(135deg, #3b82f6, #60a5fa) !important;
          color: white !important;
          transform: scale(1.1) rotate(5deg);
        }

        .brand-text:hover {
          background: linear-gradient(135deg, #3b82f6, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-container {
          animation: slideUp 0.8s ease-out;
        }
      `}</style>

      <footer style={footerStyles.footer}>
        {/* Animated Background Shapes */}
        <div style={{
          ...footerStyles.floatingShape,
          width: '300px',
          height: '300px',
          top: '-150px',
          left: '-100px',
          animationDelay: '0s'
        }} />
        <div style={{
          ...footerStyles.floatingShape,
          width: '200px',
          height: '200px',
          bottom: '-100px',
          right: '-50px',
          animationDelay: '7s'
        }} />
        <div style={{
          ...footerStyles.floatingShape,
          width: '150px',
          height: '150px',
          top: '50%',
          right: '20%',
          animationDelay: '14s'
        }} />

        <Container size="xl" style={{ padding: '3rem 1rem', position: 'relative', zIndex: 1 }} className="footer-container">
          <Stack spacing="xl">
            {/* Top Section */}
            <Group position="apart" align="flex-start">
              {/* Brand Section */}
              <Box style={{ 
                padding: '1rem',
                borderRadius: '12px',
                background: 'rgba(59, 130, 246, 0.05)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease'
              }}>
                <Text 
                  size="xl" 
                  weight={700} 
                  className="brand-text"
                  style={{
                    color: '#3b82f6',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                >
                  YourBrand
                </Text>
                <Text 
                  size="sm" 
                  style={{ 
                    maxWidth: 300, 
                    marginTop: 8,
                    color: '#64748b',
                    animation: 'pulse 3s infinite'
                  }}
                >
                  CRUD va Login bilan ishlash uchun zamonaviy veb-ilova
                </Text>
              </Box>

              {/* Links Section */}
              <Group spacing="xl" style={{ flexWrap: 'wrap' }}>
                <Box style={{ 
                  padding: '1rem',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.5)',
                  backdropFilter: 'blur(5px)'
                }}>
                  <Text size="sm" weight={600} style={{ color: '#1e40af', marginBottom: 12 }}>
                    Mahsulot
                  </Text>
                  <Stack spacing={8}>
                    <Text size="sm" color="dimmed" className="footer-link" style={footerStyles.linkHover}>
                      Xususiyatlar
                    </Text>
                    <Text size="sm" color="dimmed" className="footer-link" style={footerStyles.linkHover}>
                      Narxlar
                    </Text>
                    <Text size="sm" color="dimmed" className="footer-link" style={footerStyles.linkHover}>
                      Hujjatlar
                    </Text>
                  </Stack>
                </Box>

                <Box style={{ 
                  padding: '1rem',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.5)',
                  backdropFilter: 'blur(5px)'
                }}>
                  <Text size="sm" weight={600} style={{ color: '#1e40af', marginBottom: 12 }}>
                    Kompaniya
                  </Text>
                  <Stack spacing={8}>
                    <Text size="sm" color="dimmed" className="footer-link" style={footerStyles.linkHover}>
                      Biz haqimizda
                    </Text>
                    <Text size="sm" color="dimmed" className="footer-link" style={footerStyles.linkHover}>
                      Blog
                    </Text>
                    <Text size="sm" color="dimmed" className="footer-link" style={footerStyles.linkHover}>
                      Aloqa
                    </Text>
                  </Stack>
                </Box>

                <Box style={{ 
                  padding: '1rem',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.5)',
                  backdropFilter: 'blur(5px)'
                }}>
                  <Text size="sm" weight={600} style={{ color: '#1e40af', marginBottom: 12 }}>
                    Qo'llab-quvvatlash
                  </Text>
                  <Stack spacing={8}>
                    <Text size="sm" color="dimmed" className="footer-link" style={footerStyles.linkHover}>
                      Yordam markazi
                    </Text>
                    <Text size="sm" color="dimmed" className="footer-link" style={footerStyles.linkHover}>
                      Foydalanish shartlari
                    </Text>
                    <Text size="sm" color="dimmed" className="footer-link" style={footerStyles.linkHover}>
                      Maxfiylik
                    </Text>
                  </Stack>
                </Box>
              </Group>
            </Group>

            <Divider style={{ borderColor: 'rgba(59, 130, 246, 0.2)' }} />

            {/* Bottom Section */}
            <Group position="apart">
              <Text 
                size="sm" 
                style={{ 
                  color: '#64748b',
                  fontWeight: 500
                }}
              >
                © 2024 YourBrand. Barcha huquqlar himoyalangan.
              </Text>

              {/* Social Icons */}
              <Group spacing="sm">
                <ActionIcon 
                  size="lg" 
                  variant="light"
                  className="social-icon"
                  style={{ 
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    color: '#3b82f6',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                >
                  <IconBrandGithub size={20} />
                </ActionIcon>
                <ActionIcon 
                  size="lg" 
                  variant="light"
                  className="social-icon"
                  style={{ 
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    color: '#3b82f6',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                >
                  <IconBrandTwitter size={20} />
                </ActionIcon>
                <ActionIcon 
                  size="lg" 
                  variant="light"
                  className="social-icon"
                  style={{ 
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    color: '#3b82f6',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                >
                  <IconBrandLinkedin size={20} />
                </ActionIcon>
                <ActionIcon 
                  size="lg" 
                  variant="light"
                  className="social-icon"
                  style={{ 
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    color: '#3b82f6',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                >
                  <IconMail size={20} />
                </ActionIcon>
              </Group>
            </Group>
          </Stack>
        </Container>
      </footer>
    </>
  );
};

export default Footer;