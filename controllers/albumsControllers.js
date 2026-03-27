const albums = [
    {
      id: 1,
      band: "Pink Floyd",
      title: "The Dark Side of the Moon",
      year: 1973,
    },
    { id: 2, band: "The Beatles", title: "Abbey Road", year: 1969 },
    { id: 3, band: "Radiohead", title: "OK Computer", year: 1997 }
];

export const getAllAlbums = (req, res) => {
  res.status(200).json(albums);
};
export const getAlbumById = (req, res) => {
  const id = +req.params.id;
  const album =
    albums.find((a) => a.id === id) ??
    res.status(404).json({ message: "No album found with given id" });
  res.status(200).json(album);
};

export const saveNewAlbum = (req, res) => {
  const band =
    req.body.band ?? res.status(400).json({ message: "Band name required" });
  const title =
    req.body.title ?? res.status(400).json({ message: "Album title required" });
  const year =
    req.body.year ?? res.status(400).json({ message: "Release year required" });

  const id = albums[albums.length - 1]?.id + 1 ?? 1;

  albums.push({ id, band, title, year });
  res.status(201).json(albums[albums.length - 1]);
};

export const modifyExistingAlbumById = (req, res) => {
  const id = +req.params.id;
  const album =
    albums.find((a) => a.id === id) ??
    res.status(404).json({ message: "No album found with given id" });
  const newBand = req.body.band;
  const newTitle = req.body.title;
  const newYear = req.body.year;

  if (!newBand && !newTitle && !newYear) {
    res.status(400).json({ message: "Something needs to be changed" });
  }

  album.band = newBand ?? album.band;
  album.title = newTitle ?? album.title;
  album.year = newYear ?? album.year;
  res.status(200).json(album);
};

export const deleteAlbumById = (req, res) => {
  const id = +req.params.id;
  const index = albums.indexOf(albums.find((a) => a.id === id));
  if (index === -1) {
    res.status(404).json({ message: "No album found with given id" });
  }
  albums.splice(index, 1);
  res.status(200).json(albums);
};

export const overwriteExistingAlbumById = (req, res) => {
  const id = +req.params.id;
  const album =
    albums.find((a) => a.id === id) ??
    res.status(404).json({ message: "No album found with given id" });
  const newTitle = req.body.title;
  const newBand = req.body.band;
  const newYear = req.body.year;
  if (!newTitle || !newBand || !newYear) {
    res.status(400).json({
      message: "You need to provide new title, band and release year.",
    });
  }
  album.title = newTitle;
  album.band = newBand;
  album.year = newYear;
  res.status(200).json(album);
};
