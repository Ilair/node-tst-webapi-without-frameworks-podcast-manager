# Podcast Manager

### Descrição
Um app ao estilo netflix, aonde possa centralizar diferentes episódios de podcasts separados por categoria

### Domínio
Podcasts feitos em vídeo

### Features
- Listas os episódios podcasts em sessões de categorias
 - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome de podcast


## Como

#### Feature:
- Listas os episódios podcasts em sessões de categorias

### Como vou implementar:

GET: retorna lista de episódios

response:

```js
[
    {
        podcastName: "flow",
        episode: "CBUM - Flow #319",
        videoId: "pQSuQmUfS30",
        cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg?",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
        categories: ["saúde", "esporte", "bodybuilder"]

    },
    {
        podcastName: "flow",
        episode: "RUBENS BARRICHELLO - Flow #339",
        videoId: "4KDGTdiOV4I",
        cover: "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=4KDGTdiOV4I",
        categories: ["esporte", "corrida"]

    },
]
```