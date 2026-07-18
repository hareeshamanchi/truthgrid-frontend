import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { addNotification } from "../services/notificationService";
import {
  TextField,
  MenuItem,
  Button,
  Paper,
  Typography,
} from "@mui/material";

import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import styles from "./AddNews.module.css";

import { addNews } from "../services/newsService";

export default function AddNews() {

    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [loading, setLoading] = useState(false);

    const [news, setNews] = useState({

        title: "",

        description: "",

        category: "",

        region: "",

        sourceUrl: "",

        imageUrl: ""

    });

    const handleChange = (e) => {

        setNews({

            ...news,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        setLoading(true);

        await addNews(news);

// Save notification locally
const notifications = JSON.parse(
    localStorage.getItem("notifications") || "[]"
);

notifications.unshift({
    id: Date.now(),
    title: "News Submitted",
    message: `${news.title} has been submitted successfully.`,
    createdAt: new Date().toISOString()
});

localStorage.setItem(
    "notifications",
    JSON.stringify(notifications)
);

toast.success("News Added Successfully");

navigate("/news");

    } catch (error) {

        console.error(error);

        toast.error("Failed to Add News");

    } finally {

        setLoading(false);

    }

};
    return(

    <>

    <Sidebar/>

    <Navbar/>

    <main className={styles.page}>

        <Paper className={styles.card}>

            <Typography variant="h4">

                Add News

            </Typography>

            <Typography className={styles.subtitle}>

                Publish a new news article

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

                    <MenuItem value="Andhra Pradesh">Andhra Pradesh</MenuItem>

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

                        onClick={()=>navigate("/news")}

                    >

                        Cancel

                    </Button>

                    <Button

                        variant="contained"

                        type="submit"

                        disabled={loading}

                    >

                        {

                            loading

                            ?

                            "Publishing..."

                            :

                            "Publish News"

                        }

                    </Button>

                </div>

            </form>

        </Paper>

    </main>

    </>

    );

}