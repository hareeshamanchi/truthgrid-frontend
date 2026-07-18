import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  TextField,
  MenuItem,
  Button,
  Paper,
  Typography,
  CircularProgress,
} from "@mui/material";

import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import styles from "./EditNews.module.css";

import {
  getNewsById,
  updateNews,
} from "../services/newsService";

export default function EditNews() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [news, setNews] = useState({

        title: "",

        description: "",

        category: "",

        region: "",

        sourceUrl: "",

        imageUrl: ""

    });

    useEffect(() => {

        fetchNews();

    }, []);

    async function fetchNews() {

        try {

            const response = await getNewsById(id);

            setNews(response);

        } catch (error) {

            toast.error("Unable to load news.");

        } finally {

            setLoading(false);

        }

    }

    function handleChange(e) {

        setNews({

            ...news,

            [e.target.name]: e.target.value

        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            setSaving(true);

            await updateNews(id, news);

            toast.success("News Updated Successfully");

            navigate("/news");

        } catch (error) {

            toast.error("Failed to Update News");

        } finally {

            setSaving(false);

        }

    }

    if (loading) {

        return (

            <>
                <Sidebar />
                <Navbar />

                <main className={styles.loaderPage}>

                    <CircularProgress />

                </main>

            </>

        );

    }

    return (

        <>

            <Sidebar />

            <Navbar />

            <main className={styles.page}>

                <Paper className={styles.card}>

                    <Typography variant="h4">

                        Edit News

                    </Typography>

                    <Typography className={styles.subtitle}>

                        Update the selected news article

                    </Typography>

                    <form
                        className={styles.form}
                        onSubmit={handleSubmit}
                    >

                        <TextField
                            label="Title"
                            name="title"
                            value={news.title}
                            onChange={handleChange}
                            required
                        />

                        <TextField
                            label="Description"
                            name="description"
                            multiline
                            rows={5}
                            value={news.description}
                            onChange={handleChange}
                            required
                        />

                        <TextField
                            select
                            label="Category"
                            name="category"
                            value={news.category}
                            onChange={handleChange}
                            required
                        >
                            <MenuItem value="Politics">Politics</MenuItem>
                            <MenuItem value="Technology">Technology</MenuItem>
                            <MenuItem value="Sports">Sports</MenuItem>
                            <MenuItem value="Health">Health</MenuItem>
                            <MenuItem value="Education">Education</MenuItem>
                        </TextField>

                        <TextField
                            select
                            label="Region"
                            name="region"
                            value={news.region}
                            onChange={handleChange}
                            required
                        >
                            <MenuItem value="India">India</MenuItem>
                            <MenuItem value="Global">Global</MenuItem>
                            <MenuItem value="Andhra Pradesh">
                                Andhra Pradesh
                            </MenuItem>
                        </TextField>

                        <TextField
                            label="Image URL"
                            name="imageUrl"
                            value={news.imageUrl}
                            onChange={handleChange}
                        />

                        <TextField
                            label="Source URL"
                            name="sourceUrl"
                            value={news.sourceUrl}
                            onChange={handleChange}
                        />

                        <div className={styles.buttons}>

                            <Button
                                variant="outlined"
                                onClick={() => navigate("/news")}
                            >
                                Cancel
                            </Button>

                            <Button
                                variant="contained"
                                type="submit"
                                disabled={saving}
                            >
                                {
                                    saving
                                    ? "Updating..."
                                    : "Update News"
                                }
                            </Button>

                        </div>

                    </form>

                </Paper>

            </main>

        </>

    );

}