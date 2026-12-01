# Galeria com Localização

Aplicativo em React Native que tira fotos e registra onde cada uma foi feita, inspirado na informação de local do Google Fotos.

**Snack:** [cole aqui o link do seu Snack]

## Funcionalidades

- Captura de fotos com a câmera traseira ou frontal
- Registro da data, hora e localização de cada foto
- Galeria com o histórico das fotos
- Exibição do endereço (no celular) ou das coordenadas
- Botão para abrir o local no Google Maps
- Aviso e pedido de permissão para usar a câmera
- Salvamento da foto mesmo sem acesso à localização

## Tecnologias

- React Native com Expo (SDK 58), desenvolvido no Expo Snack
- `expo-camera`: câmera do dispositivo
- `expo-location`: geolocalização e endereço
- `@react-native-async-storage/async-storage`: histórico das fotos
- `react-native-safe-area-context`: respeito às áreas seguras da tela
- `useState`: troca entre as telas

## Estrutura

```
├── App.js                  # Controla a troca de telas
├── package.json            # Dependências
└── screens/
    ├── CameraScreen.js     # Câmera e captura da localização
    ├── GalleryScreen.js    # Histórico de fotos
    └── storage.js          # Salva e carrega os dados
```

## Como executar

1. Abra o link do Snack.
2. Instale o Expo Go no celular, em uma versão compatível com o SDK 58.
3. No Snack, escolha **My Device** e leia o QR Code.
4. Permita o acesso à câmera e à localização.

Também é possível testar pela aba **Web**, com algumas diferenças em relação ao celular.

## Limitações

- As imagens não são copiadas para uma pasta permanente. No celular ficam no cache do app, que o sistema pode apagar.
- Na versão web, o espaço de armazenamento é limitado e o endereço não é exibido.
- As fotos ficam somente no app, sem envio para a galeria do aparelho ou para a nuvem.

## Autor

[Seu nome completo] - [Sua turma]
